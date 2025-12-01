@component('mail::message')
    {{-- Logo / Brand --}}
    <div style="text-align:center; margin-bottom: 64px;">
        <img src="https://charlotte-modern-classics.s3.us-east-1.amazonaws.com/logo/cmc-logo-cream.png"
             alt="Charlotte Modern Classics"
             style="max-width: 180px; height: auto;">
    </div>

    {{--Hey {{ $signup->email }},--}}

{{--<div style="font-size: 26px; font-weight: bold; margin-bottom: 28px; text-align: center">--}}
{{--    Welcome to Charlotte Modern Classics.--}}
{{--</div>--}}

<div style="text-align: center; font-size: 16px; margin-bottom: 28px">
Thanks for joining the CMC newsletter — you’re officially on the list.
</div>

<div style="text-align: center;">
    Here’s what you can expect:
</div>
<div style="justify-items: center">
    <ul>
        <li style="line-height: 30px; padding-left: 8px;">Local meets & convoys around Charlotte</li>
        <li style="line-height: 30px; padding-left: 8px;">Garage nights and shop hangs</li>
        <li style="line-height: 30px; padding-left: 8px;">Track days & events we’re showing up to</li>
        <li style="line-height: 30px; padding-left: 8px;">Build spotlights from the community</li>
        <li style="line-height: 30px; padding-left: 8px;">Occasional hand-picked listings and parts finds</li>
    </ul>
</div>

    @component('mail::button', ['url' => config('app.url') ?? 'https://charlottemodernclassics.com'])
        Check Out CMC
    @endcomponent

    ### Help us land in your inbox

    To make sure you don’t miss anything:

    1. Add **{{ config('mail.from.address') }}** to your contacts
    2. Drag this email into your *Primary* tab (if you’re on Gmail)

    ---

    If you didn’t sign up for this, you can safely ignore this email.

    Thanks for being part of the modern classics scene,
    **Charlotte Modern Classics**

    {{-- Unsubscribe hint (link will be your actual route) --}}
    @if(! empty($signup->unsubscribe_token))
        ---

        If you’d rather not receive these emails, you can
        [unsubscribe here]({{ config('app.url') }}/unsubscribe/{{ $signup->unsubscribe_token }}).
    @endif
@endcomponent
