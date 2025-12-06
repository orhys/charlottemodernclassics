{{--@component('mail::message')--}}
{{--    --}}{{-- Logo / Brand --}}
{{--    <div style="text-align:center; margin-bottom: 64px;">--}}
{{--        <img src="https://charlotte-modern-classics.s3.us-east-1.amazonaws.com/logo/cmc-logo-cream.png"--}}
{{--             alt="Charlotte Modern Classics"--}}
{{--             style="max-width: 180px; height: auto;">--}}
{{--    </div>--}}

{{--    --}}{{--Hey {{ $signup->email }},--}}

{{--<div style="font-size: 26px; font-weight: bold; margin-bottom: 28px; text-align: center">--}}
{{--    Welcome to Charlotte Modern Classics.--}}
{{--</div>--}}

{{--<div style="text-align: center; font-size: 16px; margin-bottom: 28px">--}}
{{--Thanks for joining the CMC newsletter — you’re officially on the list.--}}
{{--</div>--}}

{{--<div style="text-align: center;">--}}
{{--    Here’s what you can expect:--}}
{{--</div>--}}
{{--<div style="justify-items: center">--}}
{{--    <ul>--}}
{{--        <li style="line-height: 30px; padding-left: 8px;">Local meets & convoys around Charlotte</li>--}}
{{--        <li style="line-height: 30px; padding-left: 8px;">Garage nights and shop hangs</li>--}}
{{--        <li style="line-height: 30px; padding-left: 8px;">Track days & events we’re showing up to</li>--}}
{{--        <li style="line-height: 30px; padding-left: 8px;">Build spotlights from the community</li>--}}
{{--        <li style="line-height: 30px; padding-left: 8px;">Occasional hand-picked listings and parts finds</li>--}}
{{--    </ul>--}}
{{--</div>--}}

{{--    @component('mail::button', ['url' => config('app.url') ?? 'https://charlottemodernclassics.com'])--}}
{{--        Check Out CMC--}}
{{--    @endcomponent--}}

{{--    ### Help us land in your inbox--}}

{{--    To make sure you don’t miss anything:--}}

{{--    1. Add **{{ config('mail.from.address') }}** to your contacts--}}
{{--    2. Drag this email into your *Primary* tab (if you’re on Gmail)--}}

{{--    -----}}

{{--    If you didn’t sign up for this, you can safely ignore this email.--}}

{{--    Thanks for being part of the modern classics scene,--}}
{{--    **Charlotte Modern Classics**--}}

{{--    --}}{{-- Unsubscribe hint (link will be your actual route) --}}
{{--    @if(! empty($signup->unsubscribe_token))--}}
{{--        -----}}

{{--        If you’d rather not receive these emails, you can--}}
{{--        [unsubscribe here]({{ config('app.url') }}/unsubscribe/{{ $signup->unsubscribe_token }}).--}}
{{--    @endif--}}
{{--@endcomponent--}}


@component('mail::message')
{{-- Hidden preview text for inboxes --}}
<span style="display:none!important;visibility:hidden;opacity:0;height:0;width:0;overflow:hidden;mso-hide:all;">
Welcome to Charlotte Modern Classics, your seat in the modern classic car scene is reserved.
</span>

{{-- Outer shell --}}
<div style="max-width:800px;margin:0 auto;background-color:#2B1E17;border-radius:24px;padding:24px 20px 32px;box-shadow:0 18px 45px rgba(0,0,0,0.6);box-sizing:border-box;">

{{-- Inner gradient container --}}
<div style="background:linear-gradient(135deg,#2B1E17 0%,#1A120E 40%,#3C2A21 100%);padding:32px 24px 40px;border-radius:18px;color:#F8EEDC;">

{{-- Top pill --}}
{{--<div style="text-align:center;margin-bottom:20px;">--}}
{{--<span style="display:inline-block;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#C8A878;padding:4px 10px;border-radius:999px;border:1px solid rgba(200,168,120,0.5);background:rgba(43,30,23,0.6);">--}}
{{--WELCOME TO THE GARAGE--}}
{{--</span>--}}
{{--</div>--}}

{{-- Logo --}}
<div style="text-align:center;margin-bottom:28px;">
<img src="https://charlotte-modern-classics.s3.us-east-1.amazonaws.com/logo/cmc-logo-cream.png"
alt="Charlotte Modern Classics"
style="max-width:200px;height:auto;display:block;margin:0 auto;">
</div>

{{-- Headline --}}
<div style="text-align:center;margin-bottom:18px;">
<p style="margin:0;font-size:26px;line-height:1.3;font-weight:700;color:#F8EEDC;text-align:center">
You’re in. The key’s on the dash.
</p>
</div>

{{-- Subheadline --}}
<div style="text-align:center;margin-bottom:22px;">
<p style="margin:0;font-size:15px;line-height:1.6;color:#F8EEDC;">
Thanks for joining the CMC newsletter. You’re officially on the list.
Expect stories, drives, and builds that make you want to grab the keys and go.
</p>
</div>

{{-- Feature card: what to expect --}}
<div style="margin:0 auto 24px;max-width:520px;background:rgba(26,18,14,0.92);border-radius:16px;border:1px solid rgba(200,168,120,0.45);padding:20px 18px 18px;box-sizing:border-box;">
<p style="margin:0 0 4px;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#C8A878;">
IN YOUR INBOX SOON
</p>
<p style="margin:0;font-size:18px;font-weight:600;color:#F8EEDC;">
Here’s what you can look forward to:
</p>

<ul style="list-style:none;padding:0;margin:14px 0 6px;">
<li style="display:flex;align-items:flex-start;margin-bottom:10px;font-size:14px;line-height:1.5;color:#F8EEDC;">
<span style="font-size:16px;margin-right:10px;">🚗</span>
<span>Local meets around Charlotte with curated routes and cars worth chasing.</span>
</li>
<li style="display:flex;align-items:flex-start;margin-bottom:10px;font-size:14px;line-height:1.5;color:#F8EEDC;">
<span style="font-size:16px;margin-right:10px;">🛠️</span>
<span>Garage nights &amp; shop hangs where the conversation is as good as the cars.</span>
</li>
<li style="display:flex;align-items:flex-start;margin-bottom:10px;font-size:14px;line-height:1.5;color:#F8EEDC;">
<span style="font-size:16px;margin-right:10px;">🏁</span>
<span>Track days &amp; events we’re showing up to. See what’s on the calendar before everyone else.</span>
</li>
<li style="display:flex;align-items:flex-start;margin-bottom:10px;font-size:14px;line-height:1.5;color:#F8EEDC;">
<span style="font-size:16px;margin-right:10px;">📸</span>
<span>Build spotlights from the community — real cars, real stories, real miles.</span>
</li>
<li style="display:flex;align-items:flex-start;margin-bottom:0;font-size:14px;line-height:1.5;color:#F8EEDC;">
<span style="font-size:16px;margin-right:10px;">🔍</span>
<span>Occasional hand-picked listings &amp; parts finds that fit the modern classics lane.</span>
</li>
</ul>
</div>

{{-- Primary CTA --}}
<div style="text-align:center;margin-bottom:24px;">
<a href="{{ config('app.url') ?? 'https://charlottemodernclassics.com' }}"
style="display:inline-block;background-color:#C8A878;color:#2B1E17;text-decoration:none;padding:12px 26px;border-radius:999px;font-size:14px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;box-shadow:0 10px 25px rgba(200,168,120,0.4);">
Step Into the CMC Garage
</a>
</div>

{{-- Inbox helper --}}
{{--<div style="background:rgba(26,18,14,0.85);border-radius:14px;padding:18px 16px;border:1px dashed rgba(200,168,120,0.45);margin:0 auto 20px;max-width:620px;box-sizing:border-box;">--}}
{{--<p style="margin:0 0 4px;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#C8A878;">--}}
{{--FIRST THINGS FIRST--}}
{{--</p>--}}
{{--<p style="margin:0 0 6px;font-size:15px;font-weight:600;color:#F8EEDC;">--}}
{{--Help us land in your inbox — not your spam folder.--}}
{{--</p>--}}
{{--<ol style="margin:0;padding-left:18px;font-size:14px;line-height:1.6;color:#F8EEDC;">--}}
{{--<li style="margin-bottom:6px;">--}}
{{--Add <strong>{{ config('mail.from.address') }}</strong> to your contacts.--}}
{{--</li>--}}
{{--<li style="margin-bottom:6px;">--}}
{{--If you’re on Gmail, drag this email into your <em>Primary</em> tab.--}}
{{--</li>--}}
{{--<li style="margin-bottom:0;">--}}
{{--Hit reply and tell us what you’re driving (or what you’re chasing). We read everything.--}}
{{--</li>--}}
{{--</ol>--}}
{{--</div>--}}

{{-- Coming up next --}}
<div style="background:rgba(26,18,14,0.85);border-radius:14px;padding:18px 16px;border:1px dashed rgba(200,168,120,0.45);margin:0 auto 20px;max-width:620px;box-sizing:border-box;">
<p style="margin:0 0 4px;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#C8A878;">
UP NEXT IN YOUR INBOX
</p>
<p style="margin:0;font-size:14px;line-height:1.6;color:#F8EEDC;">
In our next email, we’ll share the origin story of Charlotte Modern Classics — plus a peek
at the first community builds we’re lining up to feature.
</p>
</div>

{{-- Signoff --}}
<div style="max-width:620px;margin:14px auto 0;text-align:left;">
<p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#F8EEDC;">
Thanks for being part of the modern classics scene,
</p>
<p style="margin:0;font-size:14px;font-weight:600;color:#F8EEDC;">
Charlotte Modern Classics
</p>
</div>

{{-- Social bar --}}
<div style="text-align:center;margin-top:32px;margin-bottom:12px;">

<div style="font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#DCC7A1;margin-bottom:14px;">
FOLLOW THE DRIVE
</div>

<div style="display:inline-flex;align-items:center;gap:18px;">

{{-- Instagram icon --}}
<a href="https://instagram.com/charlottemodernclassics"
style="display:inline-block;text-decoration:none;">
<img src="https://charlotte-modern-classics.s3.us-east-1.amazonaws.com/email/icons/instagram-cream-flat.png"
alt="Follow CMC on Instagram"
style="display:block;width:28px;height:28px;">
</a>

{{-- Facebook icon --}}
<a href="https://facebook.com/charlottemodernclassics"
style="display:inline-block;text-decoration:none;">
<img src="https://charlotte-modern-classics.s3.us-east-1.amazonaws.com/email/icons/facebook-cream-flat.png"
alt="Follow CMC on Facebook"
style="display:block;width:28px;height:28px;">
</a>

</div>
</div>

</div>{{-- /inner gradient --}}

{{-- Footer / unsubscribe --}}
<div style="margin-top:18px;font-size:11px;line-height:1.6;color:#DCC7A1;text-align:center;">
@if(! empty($signup->unsubscribe_token))
If you didn’t sign up for this, you can safely ignore this email.<br>
Prefer not to receive these emails? You can
<a href="{{ config('app.url') }}/unsubscribe/{{ $signup->unsubscribe_token }}"
style="color:#C8A878;text-decoration:underline;">
unsubscribe here
</a>.
@else
If you didn’t sign up for this, you can safely ignore this email.
@endif
</div>

</div>{{-- /outer shell --}}
@endcomponent

