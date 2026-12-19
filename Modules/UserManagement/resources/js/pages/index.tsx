import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface UserRow {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'user';
}

export default function UserManagementIndex({ users }: { users: { data: UserRow[]; links: { url: string | null; label: string; active: boolean }[] } }) {
    const { props } = usePage<{ auth: { user: UserRow }; flash: { success?: string } }>();
    const [editing, setEditing] = useState<UserRow | null>(null);
    const form = useForm({ name: '', email: '', password: '', role: 'user' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        if (editing) {
            form.put(`/usermanagements/${editing.id}`, { onSuccess: () => { form.reset(); setEditing(null); } });
        } else {
            form.post('/usermanagements', { onSuccess: () => form.reset() });
        }
    };

    const edit = (user: UserRow) => {
        if (props.auth.user.id === user.id) {
            alert('Akun Anda tidak dapat diubah atau diturunkan role-nya.');
            return;
        }
        setEditing(user);
        form.setData({ name: user.name, email: user.email, password: '', role: user.role });
    };

    const remove = (user: UserRow) => {
        if (props.auth.user.id === user.id) {
            alert('Anda tidak dapat menghapus akun Anda sendiri.');
            return;
        }
        if (confirm(`Hapus pengguna "${user.name}"?`)) router.delete(`/usermanagements/${user.id}`);
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'User Management', href: '/usermanagements' }]}>
            <Head title="User Management" />
            <div className="space-y-6 p-4 md:p-6">
                <h1 className="text-2xl font-semibold">Manajemen Pengguna</h1>
                {props.flash.success && <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-700">{props.flash.success}</div>}

                <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4 md:grid-cols-4">
                    {(['name', 'email'] as const).map((field) => (
                        <div key={field}>
                            <label className="mb-1 block text-sm font-medium">{field === 'name' ? 'Nama' : 'Email'}</label>
                            <input type={field === 'email' ? 'email' : 'text'} value={form.data[field]} onChange={(event) => form.setData(field, event.target.value)} className="w-full rounded-lg border px-3 py-2" />
                            {form.errors[field] && <p className="mt-1 text-xs text-red-600">{form.errors[field]}</p>}
                        </div>
                    ))}
                    <div>
                        <label className="mb-1 block text-sm font-medium">{editing ? 'Password Baru (opsional)' : 'Password'}</label>
                        <input type="password" value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} className="w-full rounded-lg border px-3 py-2" />
                        {form.errors.password && <p className="mt-1 text-xs text-red-600">{form.errors.password}</p>}
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium">Role</label>
                        <select value={form.data.role} onChange={(event) => form.setData('role', event.target.value)} className="w-full rounded-lg border px-3 py-2"><option value="user">User</option><option value="admin">Admin</option></select>
                        {form.errors.role && <p className="mt-1 text-xs text-red-600">{form.errors.role}</p>}
                    </div>
                    <div className="flex items-end gap-2 md:col-span-4">
                        <button type="submit" disabled={form.processing} className="rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white dark:bg-white dark:text-neutral-900">{editing ? 'Simpan Perubahan' : 'Tambah Pengguna'}</button>
                        {editing && <button type="button" onClick={() => { setEditing(null); form.reset(); }} className="rounded-lg border px-4 py-2 text-sm">Batal</button>}
                    </div>
                </form>

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-neutral-50 dark:bg-neutral-900"><tr><th className="p-3">Nama</th><th className="p-3">Email</th><th className="p-3">Role</th><th className="p-3">Aksi</th></tr></thead>
                        <tbody>
                            {users.data.map((user) => (
                                <tr key={user.id} className="border-b last:border-0"><td className="p-3">{user.name}</td><td className="p-3">{user.email}</td><td className="p-3">{user.role}</td><td className="p-3"><button onClick={() => edit(user)} className="mr-3 text-blue-600">Edit</button><button onClick={() => remove(user)} className="text-red-600">Hapus</button></td></tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="flex gap-2">{users.links.map((link, index) => <button key={index} disabled={!link.url} onClick={() => link.url && router.get(link.url)} className={`rounded border px-3 py-1 ${link.active ? 'bg-neutral-900 text-white' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />)}</div>
            </div>
        </AppLayout>
    );
}
