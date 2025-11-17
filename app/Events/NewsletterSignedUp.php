<?php

namespace App\Events;

use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class NewsletterSignedUp
{
    use Dispatchable, SerializesModels;

    public int $signupId;

    public function __construct(int $signupId)
    {
        $this->signupId = $signupId;
    }
}
