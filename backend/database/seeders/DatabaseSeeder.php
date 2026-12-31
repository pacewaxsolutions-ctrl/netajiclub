<?php

namespace Database\Seeders;

use App\Models\Event;
use App\Models\News;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin who can mark registrations as paid. Credentials come from env vars.
        if (env('ADMIN_EMAIL') && env('ADMIN_PASSWORD')) {
            User::updateOrCreate(
                ['email' => env('ADMIN_EMAIL')],
                ['name' => env('ADMIN_NAME', 'Club Admin'), 'password' => env('ADMIN_PASSWORD')],
            );
        }

        Event::updateOrCreate(['slug' => 'state-level-badminton-championship'], [
            'title' => 'State Level Badminton Championship',
            'summary' => 'Netaji Club, Hulurisingha, Anugola presents the State Level Open Sky Badminton Tournament — Men\'s Doubles. Breakfast, lunch and dinner will be provided.',
            'description' => "State Level Open Sky Badminton Tournament, organised by Netaji Club, Hulurisingha, Anugola (Regd No. DKL 302/205-81/82).\n\nCategory: Only Men's Doubles.\nShuttle: Yonex Mavis 350.\n\nPrizes:\n• Winner — ₹30,000\n• Runner Up — ₹15,000\n• 3rd Prize — ₹5,000\n• Each Quarter Final — ₹2,000\n• Best Player — ₹1,000\n\nBreakfast, lunch and dinner will be provided.\n\nEntry fee: ₹1,000.\nContact for registration: 9668454420, 9348801799, 9853362906.",
            'image' => '/events/badminton-poster-v3.jpg',
            'venue' => 'P.K. Badminton Court, near Netaji Club, Hulurisingha, Anugola',
            'starts_on' => '2027-01-14',
            'ends_on' => '2027-01-17',
            'registration_deadline' => '2027-01-05',
            'max_participants' => null,
            'entry_fee' => 1000,
            'categories' => ['Men Doubles'],
        ]);

        $news = [
            ['Badminton Championship registrations open', 'badminton-championship-registrations-open',
                'Players can now register online for the State Level Badminton Championship.',
                'Registrations for the State Level Badminton Championship are now open. Visit the Events page and fill in the admission form before the deadline.'],
            ['Club welcomes new coaching staff', 'club-welcomes-new-coaching-staff',
                'Three certified coaches join our youth development programme.',
                'Netaji Club is proud to welcome three certified coaches who will lead our youth development programme this season.'],
            ['Annual sports day a grand success', 'annual-sports-day-a-grand-success',
                "Over 400 members took part in this year's sports day.",
                "More than 400 members took part in athletics, football, and badminton events at this year's annual sports day."],
        ];
        foreach ($news as $i => [$title, $slug, $excerpt, $body]) {
            News::updateOrCreate(['slug' => $slug], [
                'title' => $title, 'excerpt' => $excerpt, 'body' => $body,
                'published_at' => now()->subDays($i * 7),
            ]);
        }
    }
}
