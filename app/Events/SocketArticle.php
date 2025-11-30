<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use App\Http\Resources\ArticleResource;
use App\Http\Resources\CommentResource;
use App\Http\Resources\UserResource;
use App\Models\Article;


class SocketArticle implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * Create a new event instance.
     */
    public function __construct(
        public Article $article,
        public string $event,
        public $comment = null,
        public $ratingsName = null
    ) {
        //
    }

    public function broadcastWith(): array
    {
        $args = [
            'event' => $this->event,
            'article_id' => $this->article->id
        ];

        if (isset($this->comment)) {
            $args['comment'] = new CommentResource($this->comment);
        }

        if (isset($this->ratingsName)) {
            $args['ratingsName'] = new UserResource($this->ratingsName);
        }

        if ($this->event === 'article.created') {
            $args['article'] = new ArticleResource($this->article);
        }

        return $args;
    }

    /**
     * Get the channels the event should broadcast on.
     *
     * @return array<int, \Illuminate\Broadcasting\Channel>
     */
    public function broadcastOn(): array
    {
        $channels[] = new Channel('article.group.' . $this->article->group_id);
        return $channels;
    }
}
