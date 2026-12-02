<?php

namespace Database\Seeders;

use App\Models\Event;
use App\Models\News;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Event::updateOrCreate(['slug' => 'state-level-badminton-championship'], [
            'title' => 'State Level Badminton Championship',
            'summary' => 'Netaji Club presents the annual State Level Badminton Championship — singles and doubles across age groups.',
            'description' => "Players from across the state compete in knockout format over three days.\n\nShuttles will be provided by the organisers. Players must carry their own rackets and non-marking shoes. Age proof is mandatory at the time of reporting.\n\nPrizes: trophies and cash awards for winners and runners-up in every category.",
            'venue' => 'Netaji Club Indoor Stadium',
            'starts_on' => '2027-01-22',
            'ends_on' => '2027-01-24',
            'registration_deadline' => '2027-01-10',
            'max_participants' => 256,
            'entry_fee' => 500,
            'categories' => [
                'Under 13 Singles', 'Under 17 Singles', 'Men Singles', 'Women Singles',
                'Men Doubles', 'Women Doubles', 'Mixed Doubles', 'Veterans 40+ Singles',
            ],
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
