<?php

namespace Modules\Peminjaman\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Modules\Peminjaman\Http\Requests\StorePeminjamanRequest;
use Modules\Peminjaman\Models\Peminjaman;

class PeminjamanController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        if ($request->expectsJson()) {
            return response()->json([
                'data' => Peminjaman::latest()->get()->map(fn (Peminjaman $item) => $this->serializeItem($item)),
            ]);
        }

        return Inertia::render('Peminjaman::index');
    }

    public function store(StorePeminjamanRequest $request)
    {
        $validated = $request->validated();

        if ($request->hasFile('bukti')) {
            $validated['bukti_path'] = $request->file('bukti')->store('bukti-peminjaman', 'public');
        }
        unset($validated['bukti']);

        $item = Peminjaman::create($validated);

        return response()->json([
            'message' => 'Peminjaman berhasil ditambahkan.',
            'data' => $this->serializeItem($item),
        ], 201);
    }

    public function update(StorePeminjamanRequest $request, Peminjaman $peminjaman)
    {
        $validated = $request->validated();

        if ($request->hasFile('bukti')) {
            if ($peminjaman->bukti_path) {
                Storage::disk('public')->delete($peminjaman->bukti_path);
            }
            $validated['bukti_path'] = $request->file('bukti')->store('bukti-peminjaman', 'public');
        }
        unset($validated['bukti']);

        $peminjaman->update($validated);

        return response()->json([
            'message' => 'Peminjaman berhasil diperbarui.',
            'data' => $this->serializeItem($peminjaman->fresh()),
        ]);
    }

    public function destroy(Peminjaman $peminjaman)
    {
        if ($peminjaman->bukti_path) {
            Storage::disk('public')->delete($peminjaman->bukti_path);
        }
        $peminjaman->delete();

        return response()->json(['message' => 'Peminjaman berhasil dihapus.']);
    }

    private function serializeItem(Peminjaman $item): array
    {
        return [
            ...$item->toArray(),
            'bukti_url' => $item->bukti_path ? Storage::disk('public')->url($item->bukti_path) : null,
        ];
    }
}
