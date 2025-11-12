<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class NewsletterSignupRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }


    public function rules(): array
    {
        return [
            'email' => ['required', 'email:rfc,dns',
                Rule::unique('newsletter_signups', 'email_normalized')],
            'consent' => ['accepted'],
// Honeypot + submit time (optional, but helpful)
            'website' => ['nullable', 'prohibited'],   // hidden field name
            't' => ['nullable', 'integer', 'gte:800'], // ms elapsed client-side
        ];
    }

    public function messages(): array
    {
        return [
            'email.email' => 'Please enter a valid email address.',
            'email.unique' => 'This email is already subscribed.',
            'consent.accepted' => 'Please agree to receive emails before signing up.',
            'website.prohibited' => 'Form submission failed.',
            't.gte' => 'Form submission failed.',
        ];
    }
}
