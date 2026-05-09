<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Sparepart; 
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage; // Wajib import ini
use Inertia\Inertia;

class SparepartController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Spareparts', [
            'items' => Sparepart::orderBy('stock', 'asc')->get()->map(function($item) {
                return [
                    'id' => $item->id,
                    'name' => $item->name,
                    'stock' => $item->stock,
                    'raw_price' => $item->price,
                    'price' => 'Rp ' . number_format($item->price, 0, ',', '.'),
                    'status' => $item->stock < 5 ? 'Low Stock' : 'In Stock',
                    // Cek apakah ada gambar, jika ada buat URL-nya, jika tidak kembalikan null
                    'image_url' => $item->image ? asset('storage/' . $item->image) : null,
                ];
            })
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'stock' => 'required|integer|min:0',
            'price' => 'required|numeric|min:0',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048', // Validasi gambar max 2MB
        ]);

        // Jika ada file gambar yang diupload
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('spareparts', 'public');
        }

        Sparepart::create($validated);
        return redirect()->back();
    }

    public function update(Request $request, Sparepart $sparepart)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'stock' => 'required|integer|min:0',
            'price' => 'required|numeric|min:0',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            // Hapus gambar lama jika ada
            if ($sparepart->image) {
                Storage::disk('public')->delete($sparepart->image);
            }
            $validated['image'] = $request->file('image')->store('spareparts', 'public');
        }

        $sparepart->update($validated);
        return redirect()->back();
    }

    public function destroy(Sparepart $sparepart)
    {
        // Hapus gambar dari server saat data dihapus
        if ($sparepart->image) {
            Storage::disk('public')->delete($sparepart->image);
        }
        
        $sparepart->delete();
        return redirect()->back();
    }
}