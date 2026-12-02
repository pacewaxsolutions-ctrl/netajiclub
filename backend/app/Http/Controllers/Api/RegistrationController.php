<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class RegistrationController extends Controller
{
    /** Public list of players: no contact details are exposed. */
    public function index(string $slug)
    {
        $event = Event::where('slug', $slug)->where('is_published', true)->firstOrFail();

        return $event->registrations()->orderByDesc('id')
            ->get(['id', 'full_name', 'partner_name', 'category', 'district', 'state', 'club_name', 'status', 'created_at']);
    }

    public function store(Request $request, string $slug)
    {
        $event = Event::where('slug', $slug)->where('is_published', true)->firstOrFail();

        if ($event->registration_deadline->endOfDay()->isPast()) {
            return response()->json(['message' => 'Registration for this event is closed.'], 422);
        }

        if ($event->max_participants && $event->registrations()->count() >= $event->max_participants) {
            return response()->json(['message' => 'Registration is full for this event.'], 422);
        }

        $data = $request->validate([
            'full_name' => 'required|string|max:100',
            'father_name' => 'required|string|max:100',
            'date_of_birth' => 'required|date|before:today|after:1940-01-01',
            'gender' => ['required', Rule::in(['male'])], // Men's Doubles only
            'category' => ['required', Rule::in($event->categories ?? [])],
            'email' => 'required|email|max:150',
            'phone' => ['required', 'regex:/^[0-9+\-\s]{10,15}$/'],
            'address' => 'required|string|max:255',
            'district' => 'required|string|max:100',
            'state' => ['required', Rule::in(\App\Support\States::LIST)],
            'club_name' => 'nullable|string|max:150',
            'coach_name' => 'nullable|string|max:100',
            'experience_level' => ['required', Rule::in(['beginner', 'intermediate', 'advanced', 'professional'])],
            'partner_name' => 'required|string|max:100', // doubles: every entry has a partner
            'emergency_contact_name' => 'required|string|max:100',
            'emergency_contact_phone' => ['required', 'regex:/^[0-9+\-\s]{10,15}$/'],
            'medical_notes' => 'nullable|string|max:1000',
            'declaration' => 'accepted',
        ]);
        unset($data['declaration']);

        $exists = $event->registrations()
            ->where('email', $data['email'])->where('category', $data['category'])->exists();
        if ($exists) {
            $msg = 'This email is already registered for the selected category.';

            return response()->json(['message' => $msg, 'errors' => ['email' => [$msg]]], 422);
        }

        $registration = $event->registrations()->create($data + [
            'reference' => 'NC-'.strtoupper(Str::random(8)),
        ]);

        return response()->json([
            'message' => 'Registration received successfully.',
            'reference' => $registration->reference,
            'entry_fee' => $event->entry_fee,
        ], 201);
    }
}
