<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\User;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function dashboard()
    {
        // UBAH 'Admin/Dashboard' MENJADI 'Dashboard'
        return Inertia::render('Dashboard', [
            'stats' => [
                'total_booking'   => Booking::count(),
                'pending'         => Booking::where('status', 'pending')->count(),
                'in_progress'     => Booking::where('status', 'in_progress')->count(),
                'done'            => Booking::where('status', 'done')->count(),
                'total_customers' => User::where('role', 'customer')->count(),
            ],
            'bookings' => Booking::with(['user', 'vehicle', 'service'])
                ->latest()
                ->paginate(10),
            
            // TAMBAHAN: Data total_revenue untuk KPI Dashboard Admin
            'total_revenue' => Booking::where('status', 'done')
                ->join('services', 'bookings.service_id', '=', 'services.id')
                ->sum('services.price')
        ]);
    }

    public function bookings()
    {
        return Inertia::render('Admin/ManageBookings', [
            'bookings' => Booking::with(['user', 'vehicle', 'service'])
                ->latest()
                ->paginate(10),
        ]);
    }

    public function updateStatus(Request $request, Booking $booking)
    {
        $request->validate([
            'status' => 'required|in:pending,confirmed,in_progress,done,cancelled',
        ]);

        $booking->update(['status' => $request->status]);

        return back()->with('success', 'Status booking berhasil diupdate.');
    }
}