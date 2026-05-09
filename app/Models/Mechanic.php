<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mechanic extends Model {
    protected $fillable = ['name', 'specialty', 'rating', 'is_active'];

    // Relasi: Satu mekanik bisa menangani banyak booking
    public function bookings() {
        return $this->hasMany(Booking::class);
    }
}