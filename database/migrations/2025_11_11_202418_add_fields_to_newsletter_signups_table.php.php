<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('newsletter_signups', function (Blueprint $table) {
            $table->string('email_normalized')->index()->nullable();
            $table->timestamp('consent_at')->nullable();
            $table->string('consent_ip', 45)->nullable();
            $table->string('user_agent')->nullable();
            $table->string('source')->nullable();     // e.g. "newsletter-signup-init"
            $table->string('utm_source')->nullable();
            $table->string('utm_campaign')->nullable();
            $table->string('utm_medium')->nullable();
            $table->timestamp('confirmed_at')->nullable(); // double opt-in
            $table->string('unsubscribe_token', 64)->nullable()->unique();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('newsletter_signups', function (Blueprint $table) {
            $table->dropColumn([
                'email_normalized','consent_at','consent_ip','user_agent',
                'source','utm_source','utm_campaign','utm_medium',
                'confirmed_at','unsubscribe_token'
            ]);
        });
    }
};
