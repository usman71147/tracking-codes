<?php

namespace App\Http\Controllers;

use App\Models\TrackingCode;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TrackingCodeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $trackingCodes = TrackingCode::where('user_id', auth()->id())
            ->latest()
            ->get();

        return Inertia::render('Settings/TrackingCodes/Index', [
            'trackingCodes' => $trackingCodes,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('Settings/TrackingCodes/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:191'],
            'script' => ['required', 'string'],
            'active' => ['boolean'],
        ]);

        // Wrap script in <script> tags if not already wrapped
        $script = trim($validated['script']);
        if (!preg_match('/^<script[^>]*>/i', $script)) {
            $script = "<script>\n" . $script . "\n</script>";
        }

        TrackingCode::create([
            'user_id' => auth()->id(),
            'name' => $validated['name'],
            'script' => $script,
            'active' => $validated['active'] ?? true,
        ]);

        return redirect()->route('tracking-codes.index')
            ->with('success', 'Tracking code created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(TrackingCode $trackingCode): Response
    {
        $this->authorize('update', $trackingCode);

        return Inertia::render('Settings/TrackingCodes/Edit', [
            'trackingCode' => $trackingCode,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, TrackingCode $trackingCode)
    {
        $this->authorize('update', $trackingCode);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:191'],
            'script' => ['required', 'string'],
            'active' => ['boolean'],
        ]);

        // Wrap script in <script> tags if not already wrapped
        $script = trim($validated['script']);
        if (!preg_match('/^<script[^>]*>/i', $script)) {
            $script = "<script>\n" . $script . "\n</script>";
        }
        $validated['script'] = $script;

        $trackingCode->update($validated);

        return redirect()->route('tracking-codes.index')
            ->with('success', 'Tracking code updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(TrackingCode $trackingCode)
    {
        $this->authorize('delete', $trackingCode);

        $trackingCode->delete();

        return redirect()->route('tracking-codes.index')
            ->with('success', 'Tracking code deleted successfully.');
    }
}
