<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class NewsletterSignup extends Model
{
    protected $fillable = [
        'email',
        'email_normalized',
        'consent_at',
        'consent_ip',
        'user_agent',
        'source',
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'confirmed_at',
        'unsubscribe_token',
        'unsubscribed_at',
    ];

    protected $casts = [
        'consent_at'   => 'datetime',
        'confirmed_at' => 'datetime',
        'unsubscribed_at' => 'datetime',
    ];
    public function getIsUnsubscribedAttribute(): bool
    {
        return ! is_null($this->unsubscribed_at);
    }

    public function scopeSubscribed(Builder $query): Builder
    {
        return $query->whereNull('unsubscribed_at');
    }
}

