<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = [
        'name', 'category', 'price', 'duration_minutes', 'description', 'is_active'
    ];

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}