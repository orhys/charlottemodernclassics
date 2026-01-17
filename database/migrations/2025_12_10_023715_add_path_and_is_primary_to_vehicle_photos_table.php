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
        Schema::table('vehicle_photos', function (Blueprint $table) {
            $table->string('path')->nullable()->after('vehicle_id');
            $table->boolean('is_primary')->default(false)->after('sort_order');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('vehicle_photos', function (Blueprint $table) {
            $table->dropColumn(['path', 'is_primary']);
        });
    }
};
