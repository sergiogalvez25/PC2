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
        Schema::create('pista', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pabellon_id')->constrained('pabellon')->onDelete('cascade');
            $table->string('nombre_pista');
            $table->string('tipo_pista');
            $table->integer('capacidad');
            $table->decimal('precio');
            $table->boolean('cubierta');
            $table->boolean('iluminacion');
            $table->boolean('operativa');
            $table->time('hora_apertura');
            $table->time('hora_cierre');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pista');
    }
};
