<?php

namespace App\Listeners;

use App\Events\NewsletterSignedUp;
use App\Mail\WelcomeCmc;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\Mail;

class SendWelcomeEmail implements ShouldQueue
{
    public function handle(NewsletterSignedUp $event): void
    {
        Mail::to($event->signup->email)->send(new WelcomeCmc($event->signup));
    }
}
