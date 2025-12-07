<?php

namespace App\Http\Controllers;

use App\Models\NewsletterSignup;
use Inertia\Inertia;

class NewsletterUnsubscribeController extends Controller
{
    public function __invoke(string $token)
    {
        $signup = NewsletterSignup::where('unsubscribe_token', $token)->first();

        if (! $signup) {
            // Optional: pretty "link invalid" page
            return response()->view('newsletter.unsubscribe.invalid', [], 404);
        }

        if (! $signup->unsubscribed_at) {
            $signup->unsubscribed_at = now();
            $signup->save();

            // OPTIONAL: also add them to Postmark suppression list here
            // (only if you want Postmark to enforce suppression at the provider level)
            /*
            Http::withToken(config('services.postmark.token'))
                ->post('https://api.postmarkapp.com/message-streams/outbound/suppressions', [
                    'Suppressions' => [
                        ['EmailAddress' => $signup->email],
                    ],
                ]);
            */
        }

        return Inertia::render('unsubscribe', [
            'status' => 'success',
            'email'  => $signup->email,
        ]);
    }
}
