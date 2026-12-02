<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Member;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class MemberController extends Controller
{
    public function index()
    {
        return Member::orderByDesc('id')->get(['id', 'name', 'phone', 'created_at'])
            ->map(fn (Member $m) => [
                'id' => $m->id,
                'name' => $m->name,
                'phone' => $this->maskPhone($m->phone),
                'created_at' => $m->created_at,
            ]);
    }

    private function maskPhone(string $phone): string
    {
        $digits = preg_replace('/\D/', '', $phone);

        return strlen($digits) > 4
            ? substr($digits, 0, 2).str_repeat('•', strlen($digits) - 4).substr($digits, -2)
            : str_repeat('•', strlen($digits));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:100',
            'age' => 'required|integer|min:5|max:100',
            'phone' => ['required', 'regex:/^[0-9+\-\s]{10,15}$/', 'unique:members,phone'],
            'blood_group' => ['required', Rule::in(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'])],
            'address' => 'required|string|max:255',
            'pin' => ['required', 'digits:6'],
            'policy' => 'accepted',
        ], ['phone.unique' => 'This phone number is already registered.']);
        unset($data['policy']);

        $member = Member::create($data + ['reference' => 'NYC-'.strtoupper(Str::random(6))]);

        return response()->json([
            'message' => 'Welcome to the club!',
            'reference' => $member->reference,
        ], 201);
    }
}
