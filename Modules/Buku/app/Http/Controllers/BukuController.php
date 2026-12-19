<?php

namespace Modules\Buku\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\Buku\Http\Requests\StoreBukuRequest;
use Modules\Buku\Models\Buku;

class BukuController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $search = $request->string('search')->toString();
        $books = Buku::query()
            ->when($search, function ($query) use ($search) {
                $query->where(function ($query) use ($search) {
                    $query->where('judul', 'like', "%{$search}%")
                        ->orWhere('penulis', 'like', "%{$search}%")
                        ->orWhere('penerbit', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Buku::index', [
            'books' => $books,
            'filters' => ['search' => $search],
        ]);
    }

    public function store(StoreBukuRequest $request)
    {
        Buku::create($request->validated());

        return back()->with('success', 'Buku berhasil ditambahkan.');
    }

    public function update(StoreBukuRequest $request, Buku $buku)
    {
        $buku->update($request->validated());

        return back()->with('success', 'Buku berhasil diperbarui.');
    }

    public function destroy(Buku $buku)
    {
        $buku->delete();

        return back()->with('success', 'Buku berhasil dihapus.');
    }
}
