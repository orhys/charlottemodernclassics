<?php

namespace App\Providers;

protected $listen = [
    \App\Events\NewsletterSignedUp::class => [
        \App\Listeners\SendWelcomeEmail::class,
        // \App\Listeners\SyncWithEsp::class,
        // \App\Listeners\TrackAnalyticsEvent::class,
    ],
];
