{{--<x-mail::message>--}}
{{--# Introduction--}}

{{--The body of your message.--}}

{{--<x-mail::button :url="''">--}}
{{--Button Text--}}
{{--</x-mail::button>--}}

{{--Thanks,<br>--}}
{{--{{ config('app.name') }}--}}
{{--</x-mail::message>--}}

@component('mail::message')
    # Welcome to Charlotte Modern Classics

    Thanks for joining, {{ $signup->email }}!

    - Expect meet announcements, garage nights, and feature builds.
    - Follow us on IG and Discord to never miss a drop.

    @component('mail::button', ['url' => config('app.url')])
        Visit Site
    @endcomponent

    If you didn’t sign up, you can ignore this email.

    Thanks,<br>
    Charlotte Modern Classics
@endcomponent

