<?php

namespace App\Events;

use App\Models\NewsletterSignup;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class NewsletterSignedUp
{
    use Dispatchable, SerializesModels;
    public function __construct(public NewsletterSignup $signup) {}
}
