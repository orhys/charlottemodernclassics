<?php

namespace App\Services;

use App\Models\NewsletterSignup;
use App\Events\NewsletterSignedUp;
use Illuminate\Support\Str;

class SubscribeToNewsletter
{
    public function handle(
        string $email,
        ?string $consentIp = null,
        ?string $userAgent = null,
        ?string $source = null,
        array $utm = []
    ): NewsletterSignup {
        $normalized = mb_strtolower(trim($email));

        $signup = NewsletterSignup::create([
            'email'             => $email,
            'email_normalized'  => $normalized,
            'consent_at'        => now(),
            'consent_ip'        => $consentIp,
            'user_agent'        => $userAgent,
            'source'            => $source,
            'utm_source'        => $utm['utm_source'] ?? null,
            'utm_medium'        => $utm['utm_medium'] ?? null,
            'utm_campaign'      => $utm['utm_campaign'] ?? null,
            'unsubscribe_token' => Str::random(48),
        ]);

        // If you want double opt-in, emit a different event
        NewsletterSignedUp::dispatch($signup->id);

        return $signup;
    }
}
