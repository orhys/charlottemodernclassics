<?php

namespace App\Listeners;

use App\Events\NewsletterSignedUp;
use App\Mail\WelcomeCmc;
use App\Models\NewsletterSignup;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendWelcomeEmail implements ShouldQueue
{
    use InteractsWithQueue;

    public int $tries = 3;
    public array $backoff = [10, 60, 300];

    public function handle(NewsletterSignedUp $event): void
    {
        $signup = NewsletterSignup::find($event->signupId);

        // If somehow deleted between dispatch and handling, just bail gracefully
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

        Mail::to($signup->email)->send(new WelcomeCmc($signup));

        Log::info('[CMC] Welcome email dispatched', [
            'email' => $signup->email,
            'signup_id' => $signup->id,
        ]);
    }

    public function failed(NewsletterSignedUp $event, \Throwable $exception): void
    {
        Log::error('[CMC] SendWelcomeEmail failed', [
            'signup_id' => $event->signupId,
            'error' => $exception->getMessage(),
        ]);
    }
}
