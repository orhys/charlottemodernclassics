<?php

namespace App\Http\Controllers;

use App\Http\Requests\NewsletterSignupRequest;
use App\Services\SubscribeToNewsletter;
use Illuminate\Http\RedirectResponse;

class NewsletterSignupController extends Controller
{
    public function store(NewsletterSignupRequest $request): RedirectResponse
    {
        $signup = app(SubscribeToNewsletter::class)->handle(
            email: (string)$request->input('email'),
            consentIp: $request->ip(),
            userAgent: (string)$request->userAgent(),
            source: 'newsletter-signup-init',
            utm: [
                'utm_source' => $request->query('utm_source'),
                'utm_medium' => $request->query('utm_medium'),
                'utm_campaign' => $request->query('utm_campaign'),
            ],
        );

        return redirect()->route('thanks', ['email' => $signup->email])
            ->with('success', 'Thanks for joining the mailing list!');
    }
}
