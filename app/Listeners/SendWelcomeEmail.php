<?php

namespace App\Listeners;

use App\Events\NewsletterSignedUp;
use App\Mail\WelcomeCmc;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendWelcomeEmail // remove ShouldQueue for now
{
    public function handle(NewsletterSignedUp $event): void
    {
        Log::info('[CMC] SendWelcomeEmail handling', ['email' => $event->signup->email]);
        Mail::to($event->signup->email)->send(new WelcomeCmc($event->signup));
        Log::info('[CMC] Welcome email dispatched');
    }
}



