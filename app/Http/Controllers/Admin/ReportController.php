<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function index()
    {
        // Hitung total revenue dari booking yang statusnya 'done'
        $totalRevenue = Booking::join('services', 'bookings.service_id', '=', 'services.id')
            ->where('bookings.status', 'done')
            ->sum('services.price');

        // Data untuk grafik 7 hari terakhir
        $chartData = Booking::select(
                DB::raw('DATE(created_at) as date'),
                DB::raw('COUNT(*) as total')
            )
            ->where('status', 'done')
            ->where('created_at', '>=', now()->subDays(7))
            ->groupBy('date')
            ->orderBy('date', 'asc')
            ->get();

        return Inertia::render('Admin/Reports', [
            'total_revenue' => number_format($totalRevenue / 1000000, 1) . 'M',
            'revenue_raw' => $totalRevenue,
            'chart_data' => $chartData
        ]);
    }
}
