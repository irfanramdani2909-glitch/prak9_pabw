import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ClipboardList, ShieldCheck, UserCog, Users } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface DashboardProps {
    stats: {
        users: number;
        admins: number;
        regular_users: number;
    };
}

export default function Dashboard({ stats }: DashboardProps) {
    const role = usePage<{ role: string }>().props.role;
    const cards = [
        {
            title: 'Total Pengguna',
            value: stats.users,
            description: 'Seluruh akun terdaftar',
            icon: Users,
            className: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
        },
        {
            title: 'Administrator',
            value: stats.admins,
            description: 'Pengguna dengan role admin',
            icon: ShieldCheck,
            className: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
        },
        {
            title: 'Pengguna Biasa',
            value: stats.regular_users,
            description: 'Pengguna dengan role user',
            icon: UserCog,
            className: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold">Dashboard</h1>
                    <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                        Ringkasan data aplikasi dan akses cepat modul.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {cards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div key={card.title} className="rounded-xl border border-sidebar-border/70 p-5">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-neutral-500 dark:text-neutral-400">{card.title}</p>
                                        <p className="mt-2 text-3xl font-semibold">{card.value}</p>
                                    </div>
                                    <div className={`flex size-11 items-center justify-center rounded-lg ${card.className}`}>
                                        <Icon className="size-5" />
                                    </div>
                                </div>
                                <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">{card.description}</p>
                            </div>
                        );
                    })}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <Link
                        href="/buku"
                        className="rounded-xl border border-sidebar-border/70 p-5 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-lg bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300">
                                <ClipboardList className="size-5" />
                            </div>
                            <div>
                                <h2 className="font-semibold">Modul Buku</h2>
                                        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">Kelola koleksi perpustakaan</p>
                            </div>
                        </div>
                    </Link>

                    {role === 'admin' && (
                        <Link
                            href="/usermanagements"
                            className="rounded-xl border border-sidebar-border/70 p-5 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
                        >
                            <div className="flex items-center gap-3">
                                <div className="flex size-10 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300">
                                    <Users className="size-5" />
                                </div>
                                <div>
                                    <h2 className="font-semibold">Modul User Management</h2>
                                    <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">Kelola akun dan hak akses</p>
                                </div>
                            </div>
                        </Link>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
