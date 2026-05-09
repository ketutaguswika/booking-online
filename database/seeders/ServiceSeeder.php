<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'name' => 'Ganti Oli + Filter',
                'category' => 'fast_track',
                'price' => 500000,
                'duration_minutes' => 30,
                'description' => 'Servis kilat ganti oli mesin.',
            ],
            [
                'name' => 'Tune Up & Carbon Clean',
                'category' => 'light_repair',
                'price' => 750000,
                'duration_minutes' => 90,
                'description' => 'Pembersihan ruang bakar.',
            ],
            [
                'name' => 'Overhaul Mesin',
                'category' => 'heavy_repair',
                'price' => 3500000,
                'duration_minutes' => 480,
                'description' => 'Bongkar pasang mesin total.',
            ],
        ];

        foreach ($services as $service) {
            Service::create($service);
        }
    }
}