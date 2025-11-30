<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;

class RegisteredUserController extends Controller
{


    /**
     * Handle an incoming registration request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        if (isset($_SERVER['REMOTE_ADDR'])) {
            if (RateLimiter::tooManyAttempts($_SERVER['REMOTE_ADDR'] . '.register.store', maxAttempts: 4)) {
                throw ValidationException::withMessages(['email' => 'too many register attempts from your network']);
            }
        }

        $request->validate([
            /*'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            */
            'email' => 'required|confirmed|string|lowercase|email|max:80|unique:users,email',
            'password' => ['required', 'min:4', 'max:80'],
        ]);


        $user = User::create([
            'name' => 'Anonymous',
            'sameNameCounter' => null,
            'email' => $request->email,
            'password' => $request->password,
        ]);

        RateLimiter::increment($_SERVER['REMOTE_ADDR'] . '.register.store', 86400, 1);
        event(new Registered($user));

        Auth::login($user);

        $request->session()->regenerate();

        return back();
        // return redirect()->intended(route('dashboard', absolute: false));
    }
}
