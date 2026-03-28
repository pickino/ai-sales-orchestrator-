<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        \App\Models\EmailTemplate::create([
            'name' => 'Default AI Outreach',
            'content' => "Hey [Name], Quick question — when someone visits your site at night and doesn’t get an answer, how many of them end up hiring another lawyer? I built a custom AI intake assistant specifically for [Company Name] to capture those missed inquiries regarding [Practice Area]. (See the screenshot attached of it working on your site). I recorded a quick 2-minute video showing exactly how it qualifies leads and books them. Reply 'yes' and I’ll send the video over."
        ]);
    }
}
