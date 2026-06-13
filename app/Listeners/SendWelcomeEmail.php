<?php

namespace App\Listeners;

use App\Events\NewsletterSignedUp;
use App\Mail\WelcomeCmc;
use App\Models\NewsletterSignup;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendWelcomeEmail
{
    public function handle(NewsletterSignedUp $event): void
    {
        // Look up the model by ID
        $signup = NewsletterSignup::find($event->signupId);

        if (! $signup) {
            Log::warning('[CMC] Signup not found for welcome email', [
                'signup_id' => $event->signupId,
            ]);
            return;
        }

        Log::info('[CMC] SendWelcomeEmail handling', [
            'email' => $signup->email,
            'signup_id' => $signup->id,
        ]);

        try {
            // Sent synchronously during the signup request (no queue worker required).
            Mail::to($signup->email)->send(new WelcomeCmc($signup));

            Log::info('[CMC] Welcome email dispatched', [
                'email' => $signup->email,
                'signup_id' => $signup->id,
            ]);
        } catch (\Throwable $e) {
            // A mail failure must not break the signup itself.
            Log::error('[CMC] SendWelcomeEmail failed', [
                'signup_id' => $signup->id,
                'error' => $e->getMessage(),
            ]);
        }
    }
}
