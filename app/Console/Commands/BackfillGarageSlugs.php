<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

class BackfillGarageSlugs extends Command
{
    protected $signature = 'garage:backfill-slugs';
    protected $description = 'Generate first-name garage slugs for users';

    public function handle()
    {
        User::whereNull('garage_slug')->chunkById(100, function ($users) {
            foreach ($users as $user) {
                $name = trim($user->name ?? '');
                $firstName = $name
                    ? explode(' ', $name)[0]
                    : strstr($user->email, '@', true);

                $base = Str::slug($firstName) ?: 'garage';
                $slug = $base;
                $i = 1;

                while (
                User::where('garage_slug', $slug)
                    ->where('id', '!=', $user->id)
                    ->exists()
                ) {
                    $slug = "{$base}-{$i}";
                    $i++;
                }

                $user->garage_slug = $slug;
                $user->save();

                $this->info("{$user->email} → {$slug}");
            }
        });

        return self::SUCCESS;
    }
}
