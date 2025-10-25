<?php

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\NewsletterSignup;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::post('/', function (Request $request) {
    $validated = $request->validate([
        // RFC format + DNS record check
        'email' => ['required', 'email:rfc,dns', 'unique:newsletter_signups,email'],
    ], [
        'email.email' => 'Please enter a valid email address.',
        'email.unique' => 'This email is already subscribed.',
    ]);

    NewsletterSignup::create(['email' => $validated['email']]);

    return back()->with('success', 'Thanks for joining the mailing list!');
});

require __DIR__.'/settings.php';
