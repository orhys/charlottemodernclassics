<?php

use Illuminate\Http\Request;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::post('/', function (Request $request) {
    $validated = $request->validate([
        'email' => 'required|email',
    ]);

    // Example: store or send email (replace this with your logic)
    // NewsletterSignup::create(['email' => $validated['email']]);
    // or Mail::to('you@example.com')->send(new NewSignup($validated['email']));

    return back()->with('success', 'Thanks for joining the mailing list!');
});

require __DIR__.'/settings.php';
