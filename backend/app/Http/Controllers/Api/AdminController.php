<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Registration;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class AdminController extends Controller
{
    public const STATUSES = ['pending', 'paid'];

    public function login(Request $request)
    {
        $data = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $data['email'])->first();

        if (! $user || ! Hash::check($data['password'], $user->password)) {
            return response()->json(['message' => 'Invalid email or password.'], 401);
        }

        return response()->json([
            'token' => $user->createToken('admin')->plainTextToken,
            'name' => $user->name,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out.']);
    }

    public function registrations()
    {
        return Registration::with('event:id,title')->orderByDesc('id')->get([
            'id', 'event_id', 'reference', 'full_name', 'partner_name', 'phone', 'email',
            'category', 'district', 'state', 'club_name', 'status', 'created_at',
        ]);
    }

    public function updateStatus(Request $request, Registration $registration)
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(self::STATUSES)],
        ]);

        $registration->update($data);

        return response()->json(['id' => $registration->id, 'status' => $registration->status]);
    }

    public function destroy(Registration $registration)
    {
        $registration->delete();

        return response()->json(['id' => $registration->id, 'deleted' => true]);
    }
}
