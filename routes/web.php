<?php

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\NewsletterSignup;
use App\Http\Controllers\NewsletterSignupController;
use App\Mail\WelcomeCmc;

Route::get('/', fn () => Inertia::render('welcome'))->name('home');

// per-IP throttle; you can tune "5,1" => 5 req/min
Route::post('/', [NewsletterSignupController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('newsletter.store');

Route::get('/thanks', fn() => Inertia::render('thanks'))->name('thanks');

Route::prefix('email/campaign/')->group(function () {
    Route::get('/cmc-welcome', function () {
        // grab the most recent signup, or fake one if none exist
        $signup = NewsletterSignup::latest()->first()
            ?? new NewsletterSignup(['email' => 'test@example.com']);

        return new WelcomeCmc($signup);
    });
});

//Route::post('/', function (Request $request) {
//    $validated = $request->validate([
//        // RFC format + DNS record check
//        'email' => ['required', 'email:rfc,dns', 'unique:newsletter_signups,email'],
//    ], [
//        'email.email' => 'Please enter a valid email address.',
//        'email.unique' => 'This email is already subscribed.',
//    ]);
//
//    NewsletterSignup::create(['email' => $validated['email']]);
//
//    return back()->with('success', 'Thanks for joining the mailing list!');
//});

require __DIR__.'/settings.php';
