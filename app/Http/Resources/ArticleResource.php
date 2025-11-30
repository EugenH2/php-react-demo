<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\DB;
class ArticleResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'article' => $this->article,
            #'user_id' => $this->user_id,
            'user' => new UserResource($this->user),
            'group_id' => $this->group_id,
            #'attachments' => MessageAttachmentResource::collection($this->attachments),
            'timestamp' => $this->created_at,
            'updated_at' => $this->updated_at,
            'likesNames' => UserResource::collection($this->likesNames),
            'recommendsNames' => UserResource::collection($this->recommendsNames),
            'likes_exists' => $this->likes_exists,
            'recommends_exists' => $this->recommends_exists,
            'likes' => $this->likes_count,
            'recommends' => $this->recommends_count,
            'comments' => CommentResource::collection($this->getGroupComments->reverse()),
            #'likesNames' => RatingResource::collection($this->whenLoaded('ratings')),
        ];
    }
}
