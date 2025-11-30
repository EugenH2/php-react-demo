<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Article extends Model
{
    use HasFactory;

    protected $fillable = [
        'article',
        'user_id',
        'group_id',
        'last_contribution_at'
    ];


    public function likesNames()
    {
        return $this->hasManyThrough(
            User::class,
            Like::class,
            'article_id',
            'id',
            'id',
            'user_id'
        )->limit(10);
    }
    public function recommendsNames()
    {
        return $this->hasManyThrough(
            User::class,
            Recommend::class,
            'article_id',
            'id',
            'id',
            'user_id'
        )->limit(10);
    }

    public function likes()
    {
        return $this->hasMany(Like::class);
    }
    public function recommends()
    {
        return $this->hasMany(Recommend::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function comments()
    {
        return $this->hasMany(Comment::class)->latest()->limit(20);
    }

    public function getGroupComments()
    {
        return $this->hasMany(Comment::class)->latest()->limit(20);
    }

    public function group()
    {
        return $this->belongsTo(Group::class);
    }
}
