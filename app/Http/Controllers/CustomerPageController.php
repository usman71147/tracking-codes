<?php

namespace App\Http\Controllers;

use App\Models\TrackingCode;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CustomerPageController extends Controller
{
    public function show(Request $request): Response
    {
        $userId = $request->query('user_id') 
            ?? $request->session()->get('page_user_id') 
            ?? (auth()->check() ? auth()->id() : null)
            ?? \App\Models\User::first()?->id;
        
        $trackingCodes = [];
        if ($userId) {
            $trackingCodes = TrackingCode::where('user_id', $userId)
                ->where('active', true)
                ->get(['id', 'name', 'script'])
                ->toArray();
        }

        return Inertia::render('Customer/Page', [
            'trackingCodes' => $trackingCodes,
            'pageTitle' => 'Customer Page',
        ]);
    }
}
