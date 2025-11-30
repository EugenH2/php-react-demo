<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class RatingResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */

    public static $wrap = false;
    public $preserveKeys = true;
    public function toArray(Request $request): array
    {
        return [
            new UserResource($this->likesNames)
            #'recommendsNames' => new UserResource($this->recommendsNames),
        ];
    }
}
