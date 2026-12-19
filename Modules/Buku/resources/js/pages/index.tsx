import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface Buku {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    stok: number;
}

export default function BukuIndex({ books, filters }: { books: { data: Buku[]; links: { url: string | null; label: string; active: boolean }[] }; filters: { search: string } }) {
    const { props } = usePage<{ role: string; flash: { success?: string } }>();
    const isAdmin = props.role === 'admin';
    const [search, setSearch] = useState(filters.search || '');
    const [editing, setEditing] = useState<Buku | null>(null);
    const form = useForm({
        judul: '',
        penulis: '',
        penerbit: '',
        tahun_terbit: new Date().getFullYear(),
        stok: 0,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        if (editing) {
            form.put(`/buku/${editing.id}`, { onSuccess: () => { form.reset(); setEditing(null); } });
        } else {
            form.post('/buku', { onSuccess: () => form.reset() });
        }
    };

    const edit = (book: Buku) => {
        setEditing(book);
        form.setData({
            judul: book.judul,
            penulis: book.penulis,
            penerbit: book.penerbit,
            tahun_terbit: book.tahun_terbit,
            stok: book.stok,
        });
    };

    const remove = (book: Buku) => {
        if (confirm(`Hapus buku "${book.judul}"?`)) {
            router.delete(`/buku/${book.id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Buku', href: '/buku' }]}>
            <Head title="Buku" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-semibold">Data Buku</h1>
                        <p className="text-sm text-neutral-500">Kelola koleksi perpustakaan kampus.</p>
                    </div>
                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        onKeyDown={(event) => event.key === 'Enter' && router.get('/buku', { search }, { preserveState: true })}
                        placeholder="Cari judul, penulis, penerbit..."
                        className="w-full rounded-lg border px-3 py-2 md:w-72"
                    />
                </div>

                {props.flash.success && <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-700">{props.flash.success}</div>}

                {isAdmin && (
                    <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4 md:grid-cols-5">
                        {[
                            ['judul', 'Judul'],
                            ['penulis', 'Penulis'],
                            ['penerbit', 'Penerbit'],
                        ].map(([field, label]) => (
                            <div key={field}>
                                <label className="mb-1 block text-sm font-medium">{label}</label>
                                <input
                                    value={(form.data as Record<string, string | number>)[field]}
                                    onChange={(event) => form.setData(field as 'judul' | 'penulis' | 'penerbit', event.target.value)}
                                    className="w-full rounded-lg border px-3 py-2"
                                />
                                {form.errors[field] && <p className="mt-1 text-xs text-red-600">{form.errors[field]}</p>}
                            </div>
                        ))}
                        <div>
                            <label className="mb-1 block text-sm font-medium">Tahun Terbit</label>
                            <input type="number" value={form.data.tahun_terbit} onChange={(event) => form.setData('tahun_terbit', Number(event.target.value))} className="w-full rounded-lg border px-3 py-2" />
                            {form.errors.tahun_terbit && <p className="mt-1 text-xs text-red-600">{form.errors.tahun_terbit}</p>}
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-medium">Stok</label>
                            <input type="number" value={form.data.stok} onChange={(event) => form.setData('stok', Number(event.target.value))} className="w-full rounded-lg border px-3 py-2" />
                            {form.errors.stok && <p className="mt-1 text-xs text-red-600">{form.errors.stok}</p>}
                        </div>
                        <div className="flex items-end gap-2 md:col-span-5">
                            <button type="submit" disabled={form.processing} className="rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white dark:bg-white dark:text-neutral-900">
                                {editing ? 'Simpan Perubahan' : 'Tambah Buku'}
                            </button>
                            {editing && <button type="button" onClick={() => { setEditing(null); form.reset(); }} className="rounded-lg border px-4 py-2 text-sm">Batal</button>}
                        </div>
                    </form>
                )}

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-neutral-50 dark:bg-neutral-900">
                            <tr><th className="p-3">Judul</th><th className="p-3">Penulis</th><th className="p-3">Penerbit</th><th className="p-3">Tahun</th><th className="p-3">Stok</th>{isAdmin && <th className="p-3">Aksi</th>}</tr>
                        </thead>
                        <tbody>
                            {books.data.map((book) => (
                                <tr key={book.id} className="border-b last:border-0">
                                    <td className="p-3 font-medium">{book.judul}</td><td className="p-3">{book.penulis}</td><td className="p-3">{book.penerbit}</td><td className="p-3">{book.tahun_terbit}</td><td className="p-3">{book.stok}</td>
                                    {isAdmin && <td className="p-3"><button onClick={() => edit(book)} className="mr-3 text-blue-600">Edit</button><button onClick={() => remove(book)} className="text-red-600">Hapus</button></td>}
                                </tr>
                            ))}
                            {books.data.length === 0 && <tr><td colSpan={isAdmin ? 6 : 5} className="p-6 text-center text-neutral-500">Belum ada data buku.</td></tr>}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap gap-2">
                    {books.links.map((link, index) => (
                        <button key={index} disabled={!link.url} onClick={() => link.url && router.get(link.url)} className={`rounded border px-3 py-1 text-sm ${link.active ? 'bg-neutral-900 text-white' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
