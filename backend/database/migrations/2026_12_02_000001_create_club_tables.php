<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('events', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->string('slug')->unique();
            $t->text('summary');
            $t->longText('description')->nullable();
            $t->string('venue');
            $t->date('starts_on');
            $t->date('ends_on');
            $t->date('registration_deadline');
            $t->unsignedInteger('max_participants')->nullable();
            $t->unsignedInteger('entry_fee')->default(0);
            $t->json('categories')->nullable();
            $t->boolean('is_published')->default(true);
            $t->timestamps();
        });

        Schema::create('registrations', function (Blueprint $t) {
            $t->id();
            $t->foreignId('event_id')->constrained()->cascadeOnDelete();
            $t->string('reference')->unique();
            $t->string('full_name');
            $t->string('father_name');
            $t->date('date_of_birth');
            $t->string('gender', 10);
            $t->string('category');
            $t->string('email');
            $t->string('phone', 20);
            $t->string('address');
            $t->string('district');
            $t->string('club_name')->nullable();
            $t->string('coach_name')->nullable();
            $t->string('experience_level', 20);
            $t->string('partner_name')->nullable();
            $t->string('tshirt_size', 5);
            $t->string('emergency_contact_name');
            $t->string('emergency_contact_phone', 20);
            $t->text('medical_notes')->nullable();
            $t->string('status', 20)->default('pending');
            $t->timestamps();
            $t->unique(['event_id', 'email', 'category']);
        });

        Schema::create('news', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->string('slug')->unique();
            $t->text('excerpt');
            $t->longText('body');
            $t->timestamp('published_at')->nullable();
            $t->timestamps();
        });

        Schema::create('contact_messages', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('email');
            $t->string('subject');
            $t->text('message');
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contact_messages');
        Schema::dropIfExists('news');
        Schema::dropIfExists('registrations');
        Schema::dropIfExists('events');
    }
};
