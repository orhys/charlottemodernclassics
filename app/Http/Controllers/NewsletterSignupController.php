<?php

namespace App\Http\Controllers;

use App\Http\Requests\NewsletterSignupRequest;
use App\Services\SubscribeToNewsletter;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\RedirectResponse;

class NewsletterSignupController extends Controller
{
    public function store(NewsletterSignupRequest $request)
    {
        try {
            $signup = app(\App\Services\SubscribeToNewsletter::class)->handle(
                email: $request->string('email'),
                consentIp: $request->ip(),
                userAgent: $request->userAgent(),
                source: 'newsletter-signup-init',
                utm: $request->only(['utm_source', 'utm_medium', 'utm_campaign']),
            );
        } catch (UniqueConstraintViolationException $e) {
            return back()->withErrors(['email' => 'This email is already subscribed.'])->withInput();
        }

        return redirect()->route('thanks', ['email' => $signup->email])
            ->with('success', 'Thanks for signing up to receive our newsletters!');
    }
}
