<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->admin()->create([
            'name' => 'Administrator',
            'email' => 'admin@example.com',
            'password' => 'password',
        ]);

        User::factory()->create([
            'name' => 'User Biasa',
            'email' => 'user@example.com',
            'password' => 'password',
        ]);

        DB::table('bukus')->insert([
            ['judul' => 'Pemrograman Web dengan Laravel', 'penulis' => 'Adrian Kurniawan', 'penerbit' => 'Informatika', 'tahun_terbit' => 2024, 'stok' => 5, 'created_at' => now(), 'updated_at' => now()],
            ['judul' => 'Basis Data Modern', 'penulis' => 'Rina Hartati', 'penerbit' => 'Andi', 'tahun_terbit' => 2023, 'stok' => 4, 'created_at' => now(), 'updated_at' => now()],
            ['judul' => 'React untuk Pengembang Web', 'penulis' => 'Budi Santoso', 'penerbit' => 'Elex Media', 'tahun_terbit' => 2025, 'stok' => 3, 'created_at' => now(), 'updated_at' => now()],
            ['judul' => 'Algoritma dan Struktur Data', 'penulis' => 'Dewi Lestari', 'penerbit' => 'Gramedia', 'tahun_terbit' => 2022, 'stok' => 6, 'created_at' => now(), 'updated_at' => now()],
            ['judul' => 'Arsitektur Sistem Informasi', 'penulis' => 'Ahmad Fauzi', 'penerbit' => 'Informatika', 'tahun_terbit' => 2024, 'stok' => 2, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}