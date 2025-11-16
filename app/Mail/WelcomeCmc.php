<?php

namespace App\Mail;

use App\Models\NewsletterSignup;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class WelcomeCmc extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public NewsletterSignup $signup)
    {
        //
    }

    public function build()
    {
        return $this->subject('Welcome to Charlotte Modern Classics 🚗')
            ->from(config('mail.from.address'), config('mail.from.name'))
            // this renders HTML + auto plain-text, perfect for Postmark API
            ->markdown('emails.cmc.welcome', [
                'signup' => $this->signup,
            ]);
    }
}
