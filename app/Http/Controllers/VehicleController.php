<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use Illuminate\Http\Request;

class VehicleController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'brand'        => 'required|string|max:50',
            'model'        => 'required|string|max:50',
            'plate_number' => 'required|string|max:20',
            'year'         => 'required|digits:4',
        ]);

        $vehicle = Vehicle::create([
            'user_id'      => auth()->id(),
            'brand'        => $request->brand,
            'model'        => $request->model,
            'plate_number' => $request->plate_number,
            'year'         => $request->year,
        ]);

        return back()->with(['new_vehicle' => $vehicle]);
    }
}