<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;

class EventController extends Controller
{
    public function index()
    {
        return Event::where('is_published', true)->orderBy('starts_on')->get();
    }

    public function show(string $slug)
    {
        $event = Event::where('slug', $slug)->where('is_published', true)->firstOrFail();

        return array_merge($event->toArray(), [
            'registrations_count' => $event->registrations()->count(),
            'registration_open' => $event->registration_deadline->endOfDay()->isFuture(),
        ]);
    }
}
