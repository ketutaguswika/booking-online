<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Service;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function dashboard()
    {
        // PINTU PENJAGA: Jika yang login adalah admin, lempar ke rute admin.
        if (auth()->user()->role === 'admin') {
            return redirect()->route('admin.dashboard');
        }

        // Jika lolos pengecekan di atas (berarti dia customer), jalankan ini:
        $user = auth()->user();
        
        $activeBookings = Booking::where('user_id', $user->id)
            ->whereIn('status', ['pending', 'confirmed', 'in_progress'])
            ->with(['service', 'vehicle'])
            ->latest()
            ->get();

        return Inertia::render('Dashboard', [
            'activeBookings' => $activeBookings,
            'totalServis'    => Booking::where('user_id', $user->id)->count(),
            'totalVehicles'  => $user->vehicles()->count(),
        ]);
    }

    // Halaman form booking
    public function create()
    {
        return Inertia::render('Booking/Index', [
            'services' => Service::where('is_active', true)->get(),
            'vehicles' => auth()->user()->vehicles,
        ]);
    }

    // Simpan booking baru
    public function store(Request $request)
    {
        $request->validate([
            'service_id'   => 'required|exists:services,id',
            'vehicle_id'   => 'nullable|exists:vehicles,id',
            'new_vehicle'  => 'nullable|array',
            'booking_date' => 'required|date|after_or_equal:today',
            'booking_time' => 'required',
            'notes'        => 'nullable|string|max:500',
        ]);

        // Kalau user tambah kendaraan baru
        $vehicleId = $request->vehicle_id;
        if (!$vehicleId && $request->new_vehicle) {
            $vehicle = Vehicle::create([
                'user_id'      => auth()->id(),
                'brand'        => $request->new_vehicle['brand'],
                'model'        => $request->new_vehicle['model'],
                'plate_number' => $request->new_vehicle['plate_number'],
                'year'         => $request->new_vehicle['year'],
            ]);
            $vehicleId = $vehicle->id;
        }

        // Generate nomor antrean: A-001, A-002, dst per hari
        $todayCount = Booking::whereDate('booking_date', $request->booking_date)->count();
        $queueNumber = 'A-' . str_pad($todayCount + 1, 3, '0', STR_PAD_LEFT);

        $booking = Booking::create([
            'user_id'      => auth()->id(),
            'vehicle_id'   => $vehicleId,
            'service_id'   => $request->service_id,
            'queue_number' => $queueNumber,
            'booking_date' => $request->booking_date,
            'booking_time' => $request->booking_time,
            'status'       => 'pending',
            'notes'        => $request->notes,
        ]);

        return redirect()->route('booking.confirmation', $booking->id);
    }

    // Halaman konfirmasi setelah booking
    public function confirmation(Booking $booking)
    {
        // Pastikan hanya pemiliknya yang bisa lihat
        abort_if($booking->user_id !== auth()->id(), 403);

        return Inertia::render('Booking/Confirmation', [
            'booking' => $booking->load(['service', 'vehicle']),
        ]);
    }
}