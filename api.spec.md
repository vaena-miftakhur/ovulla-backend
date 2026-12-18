# Spesifikasi API Ovulla

Dokumen ini mencatat endpoint dan skema yang saat ini tersedia di backend. Fitur yang masih berupa rancangan ditandai secara terpisah di bagian bawah.

## 1. Ringkasan

| Item | Keterangan |
|---|---|
| Framework | NestJS 12 (ESM) |
| Database | PostgreSQL |
| ORM | TypeORM |
| Base URL lokal | `http://localhost:3000` |
| Prefix global | Tidak ada |
| Format request/response | JSON |

Konfigurasi database dibaca dari `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, dan `DB_NAME`. Port HTTP dibaca dari `PORT` dan default ke `3000`.

## 2. Perilaku Umum

- Endpoint yang tercantum di bagian 3 saat ini tidak memakai autentikasi atau guard.
- Response berupa data langsung dari endpoint, bukan dibungkus dengan `{ "success": true, "data": ... }`.
- Request create mengembalikan status `201`; GET, PUT, dan DELETE yang berhasil umumnya mengembalikan `200`.
- Error mengikuti format standar NestJS, misalnya:

  ```json
  {
    "message": "Fase 999 tidak ditemukan",
    "error": "Not Found",
    "statusCode": 404
  }
  ```

- ID yang dikirim ke endpoint dengan `:id` harus UUID untuk `users`, `administrators`, dan `transactions`; endpoint lainnya memakai integer.
- Controller `kb`, `questions`, `phase`, `transactions`, `transactions-detail`, dan `recommendation-transactions-detail` memasang `ValidationPipe`. DTO mendefinisikan bentuk input yang diterima.
- Controller `users` dan `administrators` belum memasang `ValidationPipe`; validasi pada DTO keduanya belum dijalankan otomatis oleh controller.

## 3. Endpoint yang Tersedia

Semua endpoint berikut tidak memerlukan token pada implementasi saat ini.

### 3.1 Users

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/users` | Daftar user aktif |
| GET | `/users/:id` | Ambil user berdasarkan UUID |
| POST | `/users` | Buat user |
| PUT | `/users/:id` | Perbarui nama, email, dan password |
| DELETE | `/users/:id` | Soft-delete user |

Body POST dan PUT:

```json
{
  "nama": "Vina",
  "email": "vina@mail.com",
  "password": "rahasia123",
  "tanggal_haid_terakhir": "2026-12-01"
}
```

`tanggal_haid_terakhir` opsional dan memakai format tanggal ISO. Fase user dapat dimuat melalui relasi `phase`. Password di-hash dengan bcrypt dan tidak disertakan dalam response. Email harus unik. DELETE menandai `deleted_at`; record tidak dihapus permanen.

### 3.2 Administrators

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/administrators` | Daftar administrator aktif |
| GET | `/administrators/:id` | Ambil administrator berdasarkan UUID |
| POST | `/administrators` | Buat administrator |
| PUT | `/administrators/:id` | Perbarui nama, email, dan password |
| DELETE | `/administrators/:id` | Soft-delete administrator |

Body POST dan PUT sama seperti `/users`. Password di-hash dan tidak dikembalikan. Email harus unik.

### 3.3 KB

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/kb` | Daftar KB |
| GET | `/kb/:id` | Ambil KB berdasarkan ID |
| POST | `/kb` | Buat KB |
| PUT | `/kb/:id` | Perbarui KB |
| DELETE | `/kb/:id` | Hapus KB |

Body POST dan PUT:

```json
{
  "kategori": "Pil",
  "periode": "Harian",
  "administrator_id": "d9418c58-2026-4b54-a065-3491066491ac"
}
```

`kategori` dan `periode` berupa teks maksimal 100 karakter. `administrator_id` adalah UUID administrator yang memasukkan data KB. KB merupakan katalog yang dapat dikaitkan dengan banyak user; relasi user-KB dikelola sebagai many-to-many.

### 3.4 Questions

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/questions` | Daftar pertanyaan |
| GET | `/questions/:id` | Ambil pertanyaan berdasarkan ID |
| POST | `/questions` | Buat pertanyaan |
| PUT | `/questions/:id` | Perbarui pertanyaan |
| DELETE | `/questions/:id` | Hapus pertanyaan |

Body POST dan PUT:

```json
{
  "questions": "Apakah siklus menstruasi teratur?",
  "type": "yes/no"
}
```

`questions` maksimal 255 karakter. `type` hanya menerima `yes/no` atau `angka`.

### 3.5 Phase

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/phase` | Daftar fase, diurutkan berdasarkan ID |
| GET | `/phase/:id` | Ambil fase berdasarkan ID |
| POST | `/phase` | Buat fase |
| PUT | `/phase/:id` | Perbarui fase |
| DELETE | `/phase/:id` | Hapus fase |

Body POST dan PUT:

```json
{
  "nama_fase": "ovulasi",
  "keterangan": "Masa ovulasi"
}
```

`nama_fase` wajib dan maksimal 100 karakter. `keterangan` opsional. Nilai fase ovulasi, menstruasi, folikuler, dan luteal belum di-seed otomatis oleh aplikasi.

### 3.6 Transactions

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/transactions` | Daftar transaksi beserta relasi |
| GET | `/transactions/:id` | Ambil transaksi UUID beserta relasi |
| POST | `/transactions` | Buat transaksi |
| PUT | `/transactions/:id` | Perbarui transaksi |
| DELETE | `/transactions/:id` | Hapus transaksi |

Body POST dan PUT:

```json
{
  "user_id": "d9418c58-2026-4b54-a065-3491066491ac",
  "mode_id": 1,
  "tanggal_transaksi": "2026-12-01",
  "tanggal_terakhir": "2026-12-28",
  "siklus": "reguler"
}
```

`user_id` harus UUID; `mode_id` integer; kedua tanggal harus berupa tanggal ISO; `siklus` maksimal 20 karakter.

GET transaksi memuat relasi `user`, `mode`, `details` (termasuk `pertanyaan`), dan `recommendations`.

### 3.7 Transactions Detail

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/transactions-detail` | Daftar jawaban detail beserta relasi |
| GET | `/transactions-detail/:id` | Ambil detail berdasarkan ID |
| POST | `/transactions-detail` | Buat jawaban detail |
| PUT | `/transactions-detail/:id` | Perbarui jawaban detail |
| DELETE | `/transactions-detail/:id` | Hapus jawaban detail |

Body POST dan PUT:

```json
{
  "transaksi_id": "d9418c58-2026-4b54-a065-3491066491ac",
  "pertanyaan_id": 1,
  "jawaban": "yes"
}
```

`transaksi_id` adalah UUID transaksi; `pertanyaan_id` integer. GET detail memuat relasi `transaksi` dan `pertanyaan`.

### 3.8 Recommendation Transactions Detail

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/recommendation-transactions-detail` | Daftar rekomendasi beserta transaksi |
| GET | `/recommendation-transactions-detail/:id` | Ambil rekomendasi berdasarkan ID |
| POST | `/recommendation-transactions-detail` | Buat rekomendasi |
| PUT | `/recommendation-transactions-detail/:id` | Perbarui rekomendasi |
| DELETE | `/recommendation-transactions-detail/:id` | Hapus rekomendasi |

Body POST dan PUT:

```json
{
  "transaksi_id": "d9418c58-2026-4b54-a065-3491066491ac",
  "rekomendasi": "Perbanyak makan buah-buahan"
}
```

`transaksi_id` adalah UUID transaksi. GET rekomendasi memuat relasi `transaksi`.

## 4. Skema Database Aktual

| Tabel | Kolom |
|---|---|
| `users` | `id` UUID, `nama`, `email` unik, `password` hash, `tanggal_haid_terakhir` nullable, `phase_id` nullable, `created_at`, `updated_at`, `deleted_at` |
| `administrators` | `id` UUID, `nama`, `email` unik, `password` hash, `created_at`, `updated_at`, `deleted_at`; satu administrator dapat memasukkan banyak KB |
| `modes` | `id` integer, `jenis` unik |
| `kb` | `id` integer, `kategori`, `periode`, `administrator_id` nullable; terhubung ke banyak user melalui `users_kb` |
| `questions` | `id` integer, `questions`, `type` |
| `phase` | `id` integer, `nama_fase`, `keterangan` nullable |
| `transactions` | `id` UUID, `user_id` UUID, `mode_id` integer, `tanggal_transaksi`, `tanggal_terakhir`, `siklus`, `created_at`, `updated_at` |
| `detail_transaksi` | `id` integer, `transaksi_id` UUID, `pertanyaan_id` integer, `jawaban` |
| `recommendation_transactions_detail` | `id` integer, `transaksi_id` UUID, `rekomendasi` |

### Relasi

- `users.phase_id` → `phase.id` (Many-to-One); satu fase dapat dialami banyak user.
- `kb.administrator_id` → `administrators.id` (Many-to-One); satu administrator dapat memasukkan banyak KB.
- `users_kb.user_id` ↔ `users.id` dan `users_kb.kb_id` ↔ `kb.id` (Many-to-Many).
- `transactions.user_id` → `users.id` (Many-to-One).
- `transactions.mode_id` → `modes.id` (Many-to-One).
- `detail_transaksi.transaksi_id` → `transactions.id` (Many-to-One; penghapusan transaksi menghapus detail terkait).
- `detail_transaksi.pertanyaan_id` → `questions.id` (Many-to-One).
- `recommendation_transactions_detail.transaksi_id` → `transactions.id` (Many-to-One; penghapusan transaksi menghapus rekomendasi terkait).
- Di sisi transaksi tersedia koleksi `details` dan `recommendations`; di sisi pertanyaan tersedia `transactionDetails`.

ID transaksi **UUID**, sedangkan ID detail, rekomendasi, fase, mode, KB, dan pertanyaan **integer**.

## 5. Belum Diimplementasikan

Berikut masih ada sebagai modul atau rancangan, tetapi belum tersedia sebagai endpoint fungsional:

- **JWT, login/register, autentikasi, dan RBAC**: modul/controller auth masih kosong dan belum ada guard. Endpoint CRUD yang ada belum terlindungi.
- **ACID untuk beberapa operasi sekaligus**: PostgreSQL mendukung transaksi, tetapi service saat ini belum membungkus operasi multi-entity dalam satu `DataSource.transaction(...)`.
- **Mode CRUD**: entitas dan modul tersedia, tetapi controller/service belum mempunyai operasi CRUD.
- **Story CRUD**: controller/service tersedia sebagai kerangka; entitas dan route CRUD belum dibuat.
- Siklus menstruasi, ovulasi, screening PCOS/sperma, deteksi tespek, reminder, dan rekomendasi umum yang disebut pada rancangan lama belum tersedia di backend saat ini.

`TypeOrmModule` saat ini menggunakan `synchronize: true`; perubahan skema diterapkan oleh TypeORM saat aplikasi berjalan. Belum ada seeder untuk data awal modes, questions, atau fase.
