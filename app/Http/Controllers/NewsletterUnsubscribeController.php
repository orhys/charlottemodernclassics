<?php

namespace App\Http\Controllers;

use App\Models\NewsletterSignup;
use Illuminate\Support\Facades\Http;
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

            // Add to Postmark suppression list
            $serverToken   = config('services.postmark.token');
            $messageStream = config('services.postmark.message_stream', 'outbound');

            if ($serverToken) {
                try {
                    Http::withHeaders([
                        'Accept' => 'application/json',
                        'X-Postmark-Server-Token' => $serverToken,
                    ])->post("https://api.postmarkapp.com/message-streams/{$messageStream}/suppressions", [
                        'Suppressions' => [
                            [
                                'EmailAddress' => $signup->email,
                                // Optional: 'SuppressionReason' => 'ManualUnsubscribe',
                            ],
                        ],
                    ]);
                } catch (\Throwable $e) {
                    // Optional: log but don’t break the UX
                    \Log::warning('Postmark suppression failed', [
                        'email' => $signup->email,
                        'error' => $e->getMessage(),
                    ]);
                }
            }
        }

        return Inertia::render('unsubscribe', [
            'status' => 'success',
            'email'  => $signup->email,
        ]);
    }
}
