<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Comment>
 */
class CommentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'comment' => fake()->realText(400),
            'created_at' => fake()->dateTimeBetween('-12 year', '-1 year'),
            'article_id' => \App\Models\Article::all()->random()->id,
            'user_id' => \App\Models\User::all()->random()->id,
        ];
    }
}
