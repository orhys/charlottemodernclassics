<?php

namespace App\Listeners;

use App\Events\NewsletterSignedUp;
use App\Mail\WelcomeCmc;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendWelcomeEmail implements ShouldQueue
{
    use InteractsWithQueue;

    /** Max retry attempts */
    public int $tries = 3;

    /** Backoff between retries (seconds) */
    public array $backoff = [10, 60, 300];

    public function handle(NewsletterSignedUp $event): void
    {
        Log::info('[CMC] SendWelcomeEmail handling', [
            'email' => $event->signup->email,
        ]);

        Mail::to($event->signup->email)
            ->send(new WelcomeCmc($event->signup));

        Log::info('[CMC] Welcome email dispatched', [
            'email' => $event->signup->email,
        ]);
    }

    public function failed(NewsletterSignedUp $event, \Throwable $exception): void
    {
        Log::error('[CMC] SendWelcomeEmail failed', [
            'email' => $event->signup->email,
            'error' => $exception->getMessage(),
        ]);
    }
}
