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
        Schema::create('vehicles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->string('year', 4)->nullable(); // allow null if "researching"
            $table->string('make');
            $table->string('model');
            $table->string('trim')->nullable();
            $table->string('nickname')->nullable();

            $table->string('status')->default('owned');
            // owned, sold, researching, looking_to_buy

            $table->unsignedInteger('mileage')->nullable();
            $table->date('purchase_date')->nullable();

            $table->string('primary_photo_url')->nullable();
            $table->text('notes')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vehicles');
    }
};
