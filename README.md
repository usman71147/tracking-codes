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
- **Cookie Banner:**
  - `components/CookieBanner.tsx` - Appears on `/customer/*` routes
  - Accept/Reject buttons
  - 30-day expiry stored in localStorage (`cookie_consent_v1`)
  - Privacy policy link
- **Tracking Code Execution:**
  - `hooks/useTrackingCodes.ts` - Helper functions
  - `injectTrackingCodes()` - Safely injects scripts
  - `isCookieConsentValid()` - Checks consent validity
  - Only executes when cookies accepted AND code is active
- **Internationalization:**
  - `resources/js/lib/i18n/en.ts` and `resources/js/lib/i18n/de.ts` hold translation messages
  - `resources/js/app.jsx` wires Tolgee with these external message files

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

### Cookie Consent Storage
Cookie consent is stored entirely on the client side in `localStorage` under the key `cookie_consent_v1`.  
The value is a small JSON object with two fields: `accepted` (a boolean indicating whether the user accepted or rejected cookies) and `expires_at` (an ISO-8601 string representing the expiration timestamp).  
When a visitor interacts with the cookie banner, the system writes this object to `localStorage` and sets the expiry 30 days into the future.  
On subsequent page loads, the frontend reads and parses this object and checks both that it exists and that `expires_at` is still in the future.  
If the data is missing, invalid, or expired, the app treats it as if no consent was given and prompts the user again with the cookie banner.

### Tracking Code Execution Flow
When a customer-facing page is requested, the backend looks up all `tracking_codes` records that belong to the relevant user and are marked as `active`.  
These codes are passed to the React page through Inertia as an array of objects that each contain the script content and metadata.  
On the client side, a dedicated hook (`useTrackingCodes`) first checks whether a valid consent object is stored in `localStorage`.  
If consent has been explicitly accepted and is still valid, the hook iterates over the list of tracking codes and injects each script into the page by dynamically creating `<script>` elements.  
If consent has not yet been given or is expired, the scripts are not injected; instead, the cookie banner is shown so the visitor can choose whether to accept or reject tracking.  
Accepting immediately injects the scripts on the current page and stores the consent decision for future visits, while rejecting simply stores a negative decision and keeps tracking disabled.

### Routes
The tracking code management UI is exposed under `/settings/tracking-codes` and follows a standard CRUD pattern.  
The index route (`GET /settings/tracking-codes`) lists all tracking codes for the authenticated user, while the create route (`GET /settings/tracking-codes/create`) displays a form for adding a new code.  
Submitting that form sends a `POST /settings/tracking-codes` request, which validates the input, sanitizes the script (by adding `<script>` tags on the server), and saves the new record.  
For existing codes, `GET /settings/tracking-codes/{id}/edit` displays an edit form where the script is shown without the surrounding `<script>` tags for easier editing.  
Updates are handled via `PUT /settings/tracking-codes/{id}`, which re-validates the data and re-wraps the script before saving.  
Deletions use `DELETE /settings/tracking-codes/{id}`, performing a soft delete so records can be recovered at the database level if necessary.  
Customer-facing pages live under `/customer/*`; when these routes are hit, the backend resolves the appropriate user (from query string, session, or fallback) and attaches that user’s active tracking codes to the Inertia response so they can be executed on the frontend subject to consent.