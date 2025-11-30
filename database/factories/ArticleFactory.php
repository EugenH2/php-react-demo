<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Article>
 */
class ArticleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'article' => fake()->realText(400),
            'created_at' => fake()->dateTimeBetween('-2 year', '-1 year'),#'now'
            'last_contribution_at' => fake()->dateTimeBetween('-2 year', '-1 year'),
            'user_id' => \App\Models\User::all()->random()->id,
            'group_id' => \App\Models\Group::all()->random()->id,
            #'likes' => fake()->buildingNumber,
            #'recommends' => fake()->buildingNumber
        ];
    }
}
