<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
class UserResource extends JsonResource
{
    public static $wrap = false;

    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'userId' => $this->id,
            'avatar_url' => $this->avatar,# ? Storage::url($this->avatar) : null,
            'username' => $this->name,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            #'last_message' => $this->last_message,
            #'last_message_date' => $this->last_message_date,
            'sameNameCounter' => $this->sameNameCounter
        ];
    }
}
