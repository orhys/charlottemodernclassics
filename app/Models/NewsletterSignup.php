<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NewsletterSignup extends Model
{
    protected $fillable = [
        'email','email_normalized','consent_at','consent_ip','user_agent',
        'source','utm_source','utm_medium','utm_campaign',
        'confirmed_at','unsubscribe_token'
    ];

    protected $casts = [
        'consent_at'   => 'datetime',
        'confirmed_at' => 'datetime',
    ];
}

