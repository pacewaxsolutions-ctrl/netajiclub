<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('members', function (Blueprint $t) {
            $t->id();
            $t->string('reference')->unique();
            $t->string('name');
            $t->string('phone', 20)->unique();
            $t->string('blood_group', 5);
            $t->string('address');
            $t->string('pin', 6);
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('members');
    }
};
