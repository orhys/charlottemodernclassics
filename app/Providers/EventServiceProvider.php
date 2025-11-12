<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        \App\Events\NewsletterSignedUp::class => [
            \App\Listeners\SendWelcomeEmail::class,
            // \App\Listeners\SyncWithEsp::class,
            // \App\Listeners\TrackAnalyticsEvent::class,
        ],
    ];

    public function boot(): void
    {
        //
    }
}


