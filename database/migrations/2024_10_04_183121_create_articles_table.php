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
        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->timestamps();
            #$table->dateTime('created_at')->default(DB::raw('CURRENT_TIMESTAMP'));
            #$table->dateTime('updated_at')->default(DB::raw('CURRENT_TIMESTAMP on update CURRENT_TIMESTAMP'));
            #$table->timestamp('created_at')->useCurrent();
            #$table->timestamp('updated_at')->useCurrentOnUpdate();    
            $table->mediumText('article')->nullable();
            $table->foreignId('user_id');#->constrained('users');
            $table->foreignId('group_id')->nullable();#->constrained('groups');
            $table->dateTime('last_contribution_at')->default(DB::raw('CURRENT_TIMESTAMP'));
        });

        #Schema::table('groups', function (Blueprint $table) {
           # $table->foreignId('last_article_id')->nullable();#->constrained('articles')->onDelete('null');
        #});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
        #Schema::dropIfExists('groups');
    }
};
