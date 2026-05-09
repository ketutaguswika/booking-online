<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Mechanic;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MechanicController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Mechanics', [
            'mechanics' => Mechanic::withCount('bookings')->get()->map(function($m) {
                return [
                    'id' => $m->id,
                    'name' => $m->name,
                    'specialty' => $m->specialty,
                    'jobs' => $m->bookings_count,
                    'rating' => $m->rating ?? '5.0',
                ];
            })
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'specialty' => 'required|string',
        ]);

        Mechanic::create($request->all());
        return redirect()->back();
    }
}
