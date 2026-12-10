# Charlotte Modern Classics

The web app for **Charlotte Modern Classics**, a car club for modern-classic enthusiasts in the Charlotte, NC area.

The site does two things:

1. **Newsletter landing page.** Visitors sign up for news about car meets, convoys, garage nights, track days, listings and build spotlights. New subscribers get a branded welcome email right away.
2. **Member garages.** Members create an account and keep a "garage" of their cars, with details, notes and photo galleries. A member can make their garage public and share it at its own URL.

## Features

### Newsletter
- Email signup on the home page with an explicit consent checkbox
- Records consent time, IP, user agent, signup source and UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`)
- Duplicate signups are blocked with an "already subscribed" message
- Rate-limited signup endpoint (5 requests per minute per IP)
- HTML welcome email (`WelcomeCmc`), sent through an event (`NewsletterSignedUp`) and listener (`SendWelcomeEmail`); a mail failure is logged and does not break the signup
- One-click unsubscribe using a per-subscriber random token

### Garage
- Add and edit vehicles: year, make, model, trim, nickname, mileage, purchase date and notes
- Vehicle status: `owned`, `sold`, `researching` or `looking_to_buy`
- Multi-photo upload (up to 5 MB per image), stored on Amazon S3
  - Full-size images are scaled to fit 2000px and saved as JPEG
  - 600×450 thumbnails are center-cropped for grids
  - Choose a primary (hero) photo; the first upload becomes primary automatically
- Full-screen photo lightbox ([yet-another-react-lightbox](https://yet-another-react-lightbox.com/))
- Owner-only editing; other visitors only see what the owner has made public

### Public garages
- Each member has a `garage_slug`, so a public garage lives at `/garage/{slug}` and each car at `/garage/{slug}/vehicles/{id}`
- Garages are private unless `garage_is_public` is set; private garages return 404
- `php artisan garage:backfill-slugs` generates slugs (from the member's first name) for accounts that don't have one

### Accounts
- Registration, login, password reset and email verification ([Laravel Fortify](https://laravel.com/docs/fortify))
- Two-factor authentication with recovery codes
- Profile, password and appearance (light/dark/system) settings

## Tech stack

| Layer | Tools |
| --- | --- |
| Backend | PHP 8.2+, [Laravel 12](https://laravel.com), Laravel Fortify |
| Frontend | [React 19](https://react.dev), TypeScript, [Inertia.js 2](https://inertiajs.com) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com), Radix UI primitives (shadcn/ui-style components), Lucide icons |
| Routing helpers | [Laravel Wayfinder](https://github.com/laravel/wayfinder), [Ziggy](https://github.com/tighten/ziggy) |
| Images | [Intervention Image 3](https://image.intervention.io), Amazon S3 (via Flysystem) |
| Mail | Postmark in production; the `log` mailer locally |
| Build | Vite 7, React Compiler (Babel plugin) |
| Quality | PHPUnit, Laravel Pint, ESLint, Prettier, GitHub Actions |

The project started from the official [Laravel React starter kit](https://github.com/laravel/react-starter-kit).

## Getting started

### Requirements
- PHP 8.2 or newer (CI runs 8.4) with the GD or Imagick extension (for image processing)
- Composer 2
- Node.js 22 (see `.nvmrc`)
- SQLite (default) or MySQL/PostgreSQL

### Install

```bash
git clone https://github.com/orhys/charlottemodernclassics.git
cd charlottemodernclassics
composer setup
```

`composer setup` installs PHP and Node dependencies, creates `.env` from `.env.example`, generates an app key, runs the migrations and builds the frontend.

If you're using SQLite and the migration step complains that the database is missing, create it and migrate again:

```bash
touch database/database.sqlite
php artisan migrate
```

### Run locally

```bash
composer dev
```

This starts the Laravel server, a queue listener, the log viewer (Pail) and the Vite dev server together. If you use [Laravel Herd](https://herd.laravel.com), the site is already served at `http://charlottemodernclassics.test`, so you only need `npm run dev`.

For server-side rendering, use `composer dev:ssr`.

### Sample data

```bash
php artisan db:seed                        # a single test user: test@example.com / password
php artisan db:seed --class=GarageSeeder   # 5 public garages with vehicles and photos
```

## Configuration

Copy `.env.example` to `.env` (the setup script does this) and fill in what you need. Never commit `.env`.

| Variable | Purpose |
| --- | --- |
| `APP_URL` | Base URL; used in links in emails, such as the unsubscribe link |
| `DB_CONNECTION` and `DB_*` | Database; SQLite by default |
| `MAIL_MAILER` | `log` writes emails to `storage/logs` locally; use `postmark` in production |
| `POSTMARK_API_TOKEN` | Postmark server token, if `MAIL_MAILER=postmark` |
| `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME` | Sender for outgoing mail |
| `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | Credentials for the S3 bucket that stores vehicle photos |
| `AWS_DEFAULT_REGION`, `AWS_BUCKET`, `AWS_URL` | S3 bucket location and public URL |

Photo upload writes straight to the `s3` disk, so it needs a bucket that allows public-read objects. Everything else works without S3.

## Project layout

```
app/
  Console/Commands/      garage:backfill-slugs
  Events/, Listeners/    NewsletterSignedUp → SendWelcomeEmail
  Http/Controllers/      Garage, PublicGarage, VehiclePhoto, Newsletter signup/unsubscribe, Settings
  Mail/                  WelcomeCmc mailable
  Models/                User, Vehicle, VehiclePhoto, NewsletterSignup
  Services/              SubscribeToNewsletter
database/
  migrations/            users, newsletter_signups, vehicles, vehicle_photos, garage visibility
  seeders/               DatabaseSeeder, GarageSeeder
resources/
  js/pages/              welcome, thanks, unsubscribe, garage/*, auth/*, settings/*
  js/components/         app shell, gallery lightbox, ui/ primitives
  views/emails/          welcome email template
routes/
  web.php                public pages, newsletter, garage routes
  settings.php           account settings routes
```

## Routes at a glance

| Path | Access | Description |
| --- | --- | --- |
| `/` | Public | Landing page and newsletter signup |
| `/thanks` | Public | Post-signup confirmation |
| `/unsubscribe/{token}` | Public | Unsubscribe from the newsletter |
| `/my-garage` | Signed in, verified | Your garage |
| `/garage/vehicles/create` | Signed in, verified | Add a vehicle |
| `/garage/vehicles/{id}` and `/edit` | Owner | View or edit a vehicle and manage its photos |
| `/garage/{slug}` | Public, if enabled | A member's public garage |
| `/garage/{slug}/vehicles/{id}` | Public, if enabled | A vehicle in a public garage |
| `/settings/*` | Signed in | Profile, password, appearance and two-factor settings |

## Testing and code quality

```bash
composer test          # PHPUnit test suite
vendor/bin/pint        # PHP code style
npm run lint           # ESLint (with --fix)
npm run format         # Prettier
npm run types          # TypeScript type check
```

GitHub Actions runs the tests and linters on pushes and pull requests to `main`.

## License

Released under the [MIT License](LICENSE).
