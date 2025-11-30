<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Group;
use App\Models\Message;
use App\Models\Article;
use App\Models\Comment;
use App\Models\Conversation;
use Carbon\Carbon;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@test.com',
            'password' => bcrypt('test'),
            #'is_admin' => true
        ]);

        User::factory()->create([
            'name' => 'Test2 User',
            'email' => 'test2@test.com',
            'password' => bcrypt('test')
        ]);

        User::factory(count: 100)->create();

        for ($i = 0; $i < 5; $i++) {
            $groupName = null;
            if ($i == 0) {
                $groupName = 'main';
            }
            if ($i == 1) {
                $groupName = 'side';
            }

            if ($groupName) {
                $group = Group::factory()->create(['owner_id' => 1, 'name' => $groupName]);
            } else {
                $group = Group::factory()->create(['owner_id' => 1]);
            }

            $users = User::inRandomOrder()->limit(rand(2, 5))->pluck('id');
            $group->users()->attach(array_unique([1, ...$users]));
        }

        Article::factory(100)->create();
        
        Comment::factory(2000)->create();
    }
}
