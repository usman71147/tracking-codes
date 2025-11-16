# Tracking Codes Implementation Summary

## Completed Features

### 1. Database Schema
- `tracking_codes` table with the following columns:
  - `id`
  - `user_id` (FK to `users.id`)
  - `name`
  - `script` (text)
  - `active` (boolean, default true)
  - `created_at`
  - `updated_at`
  - `deleted_at` (soft deletes)

### 2. Backend (Laravel)
- `TrackingCode` model with SoftDeletes
- Automatic script sanitization (removes `<script>` tags)
- `TrackingCodeController` with full CRUD
- Policy-based authorization (users can only manage their own codes)
- Only `active` codes are returned for customer pages
- Validation: name (max 191), script (required)

### 3. Frontend (React + TypeScript + Inertia)
- **Settings Pages:**
  - `Settings/TrackingCodes/Index.tsx` - List view with cards
  - `Settings/TrackingCodes/Create.tsx` - Create form
  - `Settings/TrackingCodes/Edit.tsx` - Edit form
  - `components/TrackingCodeFormFields.tsx` - Reusable form component
- **Cookie Consent (vanilla-cookieconsent library):**
  - `lib/cookieConsent.ts` - CookieConsent configuration and utilities
  - `components/CustomerCookieBanner.tsx` - Shows consent modal on `/customer/*` routes only
  - `components/CookieConsentSync.tsx` - Syncs language changes between Tolgee and CookieConsent
  - `components/RouteCookieManager.tsx` - Hides modals when navigating away from customer pages
  - `css/cookieConsent.css` - Custom styling matching application color scheme (#3B5FFF)
  - Consent modal appears only on customer-facing pages (`/customer/*` routes)
  - Accept All / Reject (Necessary Only) buttons
  - Cookie preferences modal with category management
  - 30-day expiry configured in CookieConsent settings
  - Fully localized (English and German)
  - Modal content updates dynamically when language changes
  - Centered consent modal, right-side preferences modal
- **Tracking Code Execution:**
  - `hooks/useTrackingCodes.ts` - Helper functions
  - `injectTrackingCodes()` - Safely injects scripts
  - `isCookieConsentValid()` - Checks consent validity via CookieConsent API
  - Only executes when analytics cookies accepted AND code is active
  - Listens to CookieConsent events for real-time injection on consent change
- **Internationalization:**
  - `resources/js/lib/i18n/en.ts` and `resources/js/lib/i18n/de.ts` hold translation messages
  - `resources/js/app.jsx` wires Tolgee with these external message files
  - Cookie consent translations integrated with Tolgee system
  - Language changes automatically update cookie consent modal content

### 4. UI Components
- Button, Input, Label, Textarea, Dialog, Badge, Checkbox
- Layout component for consistent page structure
- Toast notifications (sonner) for success/error messages
- Card-based design matching reference files
- Active/Inactive status badges

### 5. Security Features
- Script sanitization (removes `<script>` tags on save)
- Policy-based authorization
- Only active codes execute
- User-scoped queries (users only see their own codes)

## 📋 Implementation Details

### Cookie Consent Implementation
Cookie consent is implemented using the [vanilla-cookieconsent](https://cookieconsent.orestbida.com) library, providing GDPR/CCPA compliant cookie consent management.

**Storage and Configuration:**
- Cookie consent preferences are stored in a cookie (managed by vanilla-cookieconsent library)
- Cookie expiry is set to 30 days
- Consent modal appears only on customer-facing pages (`/customer/*` routes)
- Preferences modal allows users to manage cookie categories individually

**Features:**
- **Two categories:** `necessary` (always enabled, read-only) and `analytics` (user-controlled)
- **Localization:** Full support for English and German via Tolgee integration
- **Dynamic language updates:** Modal content automatically updates when user changes language
- **Route-based display:** Consent modal only shows on `/customer/*` routes
- **Auto-hide on navigation:** Modals automatically hide when navigating away from customer pages
- **Custom styling:** Styled to match application color scheme (primary color: #3B5FFF)
- **Centered modal:** Consent modal is centered, preferences modal is right-aligned

**Components:**
- `CustomerCookieBanner`: Conditionally shows consent modal on customer pages
- `CookieConsentSync`: Synchronizes language changes between Tolgee and CookieConsent
- `RouteCookieManager`: Manages modal visibility based on current route

**Integration:**
- CookieConsent library initialized in `app.jsx` with translations from Tolgee
- Tracking codes only execute when `analytics` category is accepted
- Real-time consent changes trigger immediate tracking code injection/rejection

### Tracking Code Execution Flow
When a customer-facing page is requested, the backend looks up all `tracking_codes` records that belong to the relevant user and are marked as `active`.  
These codes are passed to the React page through Inertia as an array of objects that each contain the script content and metadata.  
On the client side, a dedicated hook (`useTrackingCodes`) uses the CookieConsent library API to check whether the `analytics` category has been accepted.  
If analytics cookies have been explicitly accepted and consent is still valid (not expired), the hook iterates over the list of tracking codes and injects each script into the page by dynamically creating `<script>` elements.  
If consent has not yet been given or analytics cookies are rejected, the scripts are not injected; instead, the cookie consent modal is shown (on customer pages) so the visitor can choose whether to accept or reject tracking cookies.  
Accepting analytics cookies immediately injects the scripts on the current page (via event listeners) and stores the consent decision for future visits. Rejecting analytics cookies stores that decision and keeps tracking disabled until the user changes their preferences or consent expires (after 30 days).

**Event-Driven Execution:**
- The application listens to CookieConsent events (`cc:onConsent` and `cc:onChange`)
- When consent changes (accept/reject/update), tracking codes are automatically injected or removed
- This provides real-time tracking code management without requiring page reloads

### Routes
The tracking code management UI is exposed under `/settings/tracking-codes` and follows a standard CRUD pattern.  
The index route (`GET /settings/tracking-codes`) lists all tracking codes for the authenticated user, while the create route (`GET /settings/tracking-codes/create`) displays a form for adding a new code.  
Submitting that form sends a `POST /settings/tracking-codes` request, which validates the input, sanitizes the script (by adding `<script>` tags on the server), and saves the new record.  
For existing codes, `GET /settings/tracking-codes/{id}/edit` displays an edit form where the script is shown without the surrounding `<script>` tags for easier editing.  
Updates are handled via `PUT /settings/tracking-codes/{id}`, which re-validates the data and re-wraps the script before saving.  
Deletions use `DELETE /settings/tracking-codes/{id}`, performing a soft delete so records can be recovered at the database level if necessary.  
Customer-facing pages live under `/customer/*`; when these routes are hit, the backend resolves the appropriate user (from query string, session, or fallback) and attaches that user’s active tracking codes to the Inertia response so they can be executed on the frontend subject to consent.