<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use Illuminate\Support\Facades\RateLimiter;

class ProfileController extends Controller
{
    public function getSameNameCounter(Request $request)
    {
        if (RateLimiter::tooManyAttempts(Auth::user()->id . '.sameName.get', maxAttempts: 5)) {
            $seconds = RateLimiter::availableIn(Auth::user()->id . '.sameName.get');
            return [
                'error 429: ' => $seconds
            ];
        }

        $userCount = User::where("name", $request->name)->count();

        RateLimiter::increment(Auth::user()->id . '.sameName.get', 1, 1);
        return [
            'sameNameCounter' => $userCount
        ];
    }

    public function editName(Request $request)
    {
        $request->validate([
            'name' => ['required', 'string', 'max:40', 'not_regex:/#/'],
        ]);


        $user = User::findOrFail(Auth::user()->id);
        $requestNameFormated = strtolower(trim($request->name));

        if (
            $requestNameFormated !== strtolower($user->name) ||
            $requestNameFormated === 'anonymous'
        ) {

            $users = User::where("name", $requestNameFormated)
                ->orderBy('sameNameCounter', 'asc')->get();

            $sameNameCounter = null;
            $counter = 1;
            foreach ($users as $iuser) {
                if (!$iuser->sameNameCounter)
                    continue;
                if ($iuser->sameNameCounter != $counter) {
                    $sameNameCounter = $counter;
                    break;
                }

                $counter++;
            }
            if (!$sameNameCounter) {
                $sameNameCounter = $counter;
            }

            $user->sameNameCounter = $sameNameCounter;
        }

        $user->name = trim($request->name);
        $user->save();

        return back();
    }

    public function editAvatar(Request $request)
    {
        $request->validate([
            'url' => ['string', 'max:255', 'nullable'],
        ]);

        $user = User::findOrFail(Auth::user()->id);
        $user->avatar = $request->url;
        $user->save();

        return back();
    }
}
