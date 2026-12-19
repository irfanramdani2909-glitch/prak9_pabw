import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { FormEvent, useEffect, useState } from 'react';

interface Peminjaman {
    id: number;
    nama_peminjam: string;
    judul_buku: string;
    tanggal_pinjam: string;
    tanggal_kembali: string | null;
    status: 'Dipinjam' | 'Dikembalikan';
    bukti_url?: string | null;
}

const emptyForm = {
    nama_peminjam: '',
    judul_buku: '',
    tanggal_pinjam: '',
    tanggal_kembali: '',
    status: 'Dipinjam',
};

export default function PeminjamanIndex() {
    const [items, setItems] = useState<Peminjaman[]>([]);
    const [form, setForm] = useState(emptyForm);
    const [file, setFile] = useState<File | null>(null);
    const [editing, setEditing] = useState<Peminjaman | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [message, setMessage] = useState('');

    const load = async () => {
        const response = await fetch('/peminjaman', { headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' } });
        if (response.ok) setItems((await response.json()).data);
    };

    useEffect(() => { load(); }, []);

    const submit = async (event: FormEvent) => {
        event.preventDefault();
        setErrors({});
        setMessage('');

        const body = new FormData();
        Object.entries(form).forEach(([key, value]) => body.append(key, value));
        if (file) body.append('bukti', file);
        if (editing) body.append('_method', 'PUT');

        const response = await fetch(editing ? `/peminjaman/${editing.id}` : '/peminjaman', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                'X-CSRF-TOKEN': document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content || '',
            },
            body,
        });
        const result = await response.json();

        if (response.status === 422) {
            const validationErrors: Record<string, string> = {};
            Object.entries(result.errors || {}).forEach(([key, value]) => {
                validationErrors[key] = (value as string[])[0];
            });
            setErrors(validationErrors);
            return;
        }

        if (!response.ok) return;
        setMessage(result.message);
        setForm(emptyForm);
        setFile(null);
        setEditing(null);
        await load();
    };

    const edit = (item: Peminjaman) => {
        setEditing(item);
        setForm({
            nama_peminjam: item.nama_peminjam,
            judul_buku: item.judul_buku,
            tanggal_pinjam: item.tanggal_pinjam?.substring(0, 10) || '',
            tanggal_kembali: item.tanggal_kembali?.substring(0, 10) || '',
            status: item.status,
        });
        setFile(null);
    };

    const remove = async (item: Peminjaman) => {
        if (!confirm(`Hapus peminjaman "${item.nama_peminjam}"?`)) return;
        const response = await fetch(`/peminjaman/${item.id}`, {
            method: 'DELETE',
            headers: { Accept: 'application/json', 'X-CSRF-TOKEN': document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content || '', 'X-Requested-With': 'XMLHttpRequest' },
        });
        if (response.ok) {
            setMessage((await response.json()).message);
            await load();
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Peminjaman', href: '/peminjaman' }]}>
            <Head title="Peminjaman" />
            <div className="space-y-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold">Data Peminjaman</h1>
                    <p className="text-sm text-neutral-500">Tambah, ubah, dan hapus data tanpa berpindah halaman.</p>
                </div>

                {message && <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-700">{message}</div>}

                <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4 md:grid-cols-3">
                    {([
                        ['nama_peminjam', 'Nama Peminjam', 'text'],
                        ['judul_buku', 'Judul Buku', 'text'],
                        ['tanggal_pinjam', 'Tanggal Pinjam', 'date'],
                        ['tanggal_kembali', 'Tanggal Kembali', 'date'],
                    ] as const).map(([field, label, type]) => (
                        <div key={field}>
                            <label className="mb-1 block text-sm font-medium">{label}</label>
                            <input type={type} value={form[field]} onChange={(event) => setForm({ ...form, [field]: event.target.value })} className="w-full rounded-lg border px-3 py-2" />
                            {errors[field] && <p className="mt-1 text-xs text-red-600">{errors[field]}</p>}
                        </div>
                    ))}
                    <div>
                        <label className="mb-1 block text-sm font-medium">Status</label>
                        <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="w-full rounded-lg border px-3 py-2">
                            <option>Dipinjam</option><option>Dikembalikan</option>
                        </select>
                        {errors.status && <p className="mt-1 text-xs text-red-600">{errors.status}</p>}
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium">Bukti Peminjaman</label>
                        <input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={(event) => setFile(event.target.files?.[0] || null)} className="w-full rounded-lg border px-3 py-2" />
                        {errors.bukti && <p className="mt-1 text-xs text-red-600">{errors.bukti}</p>}
                    </div>
                    <div className="flex items-end gap-2 md:col-span-3">
                        <button type="submit" className="rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white dark:bg-white dark:text-neutral-900">{editing ? 'Simpan Perubahan' : 'Tambah Peminjaman'}</button>
                        {editing && <button type="button" onClick={() => { setEditing(null); setForm(emptyForm); setFile(null); }} className="rounded-lg border px-4 py-2 text-sm">Batal</button>}
                    </div>
                </form>

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-neutral-50 dark:bg-neutral-900"><tr><th className="p-3">Peminjam</th><th className="p-3">Buku</th><th className="p-3">Pinjam</th><th className="p-3">Kembali</th><th className="p-3">Status</th><th className="p-3">Bukti</th><th className="p-3">Aksi</th></tr></thead>
                        <tbody>
                            {items.map((item) => (
                                <tr key={item.id} className="border-b last:border-0">
                                    <td className="p-3">{item.nama_peminjam}</td><td className="p-3">{item.judul_buku}</td><td className="p-3">{item.tanggal_pinjam?.substring(0, 10)}</td><td className="p-3">{item.tanggal_kembali?.substring(0, 10) || '-'}</td><td className="p-3">{item.status}</td>
                                    <td className="p-3">{item.bukti_url ? <a href={item.bukti_url} target="_blank" className="text-blue-600">Lihat bukti</a> : '-'}</td>
                                    <td className="p-3"><button onClick={() => edit(item)} className="mr-3 text-blue-600">Edit</button><button onClick={() => remove(item)} className="text-red-600">Hapus</button></td>
                                </tr>
                            ))}
                            {items.length === 0 && <tr><td colSpan={7} className="p-6 text-center text-neutral-500">Belum ada data peminjaman.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
