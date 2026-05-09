<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ServiceController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Services', [
            'services' => Service::all()
        ]);
    }

    public function update(Request $request, Service $service)
    {
        $validated = $request->validate([
            'price' => 'required|numeric',
            'is_active' => 'required|boolean'
        ]);

        $service->update($validated);
        return redirect()->back();
    }
}