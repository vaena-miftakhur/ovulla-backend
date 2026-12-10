# Spesifikasi API Ovulla (Backend)

Draft v0.1. Backend: NestJS + PostgreSQL, dijalankan dengan Docker Compose.

## 1. Ringkasan

| Item | Keterangan |
|---|---|
| Framework | NestJS (ESM) |
| Database | PostgreSQL 16 |
| ORM | TypeORM |
| Autentikasi | JWT (Bearer token) |
| Transaksi | ACID (PostgreSQL + TypeORM transaction) |
| Layanan citra dan ML | Python (OpenCV, scikit-learn) di container terpisah |
| Base URL (VM) | `http://IP-VM:3000/api` |
| Format data | JSON |
| Klien | Flutter (mobile dan web) |

## 2. Aturan Umum

**Header untuk endpoint yang butuh login:**

```
Authorization: Bearer <token>
Content-Type: application/json
```

**Format respons sukses:**

```json
{ "success": true, "data": { } }
```

**Format respons error:**

```json
{ "success": false, "message": "Pesan error" }
```

**Kode status:**

| Kode | Arti |
|---|---|
| 200 | Berhasil |
| 201 | Data berhasil dibuat |
| 400 | Input tidak valid |
| 401 | Belum login atau token salah |
| 404 | Data tidak ditemukan |
| 500 | Kesalahan server |

## 3. Endpoint

Tanda **Auth**: Ya = wajib login.

### 3.1 Auth

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| POST | `/auth/register` | Tidak | Daftar akun |
| POST | `/auth/login` | Tidak | Login, mendapat token |

**POST /auth/register**

```json
{ "name": "Vina", "email": "vina@mail.com", "password": "rahasia123" }
```

Respons 201:

```json
{ "success": true, "data": { "id": 1, "name": "Vina", "email": "vina@mail.com" } }
```

**POST /auth/login**

```json
{ "email": "vina@mail.com", "password": "rahasia123" }
```

Respons 200:

```json
{ "success": true, "data": { "token": "<jwt>" } }
```

### 3.2 User dan Mode

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| GET | `/users/me` | Ya | Lihat profil dan mode aktif |
| PATCH | `/users/me/mode` | Ya | Pilih mode |

**PATCH /users/me/mode**

Nilai `mode`: `promil`, `pencegahan`, `menstruasi`.

```json
{ "mode": "promil" }
```

### 3.3 Menstruasi dan Ovulasi

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| POST | `/cycles` | Ya | Catat siklus menstruasi |
| GET | `/cycles` | Ya | Riwayat siklus |
| GET | `/cycles/ovulation` | Ya | Hitung masa subur dan perkiraan ovulasi |

**POST /cycles**

```json
{ "start_date": "2026-11-01", "end_date": "2026-11-06" }
```

**GET /cycles/ovulation**

Respons 200:

```json
{
  "success": true,
  "data": {
    "next_period": "2026-11-29",
    "ovulation_date": "2026-11-15",
    "fertile_window": { "start": "2026-11-10", "end": "2026-11-16" }
  }
}
```

### 3.4 Screening (mode promil)

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| POST | `/screening/pcos` | Ya | Screening calon ibu (indikasi PCOS) |
| POST | `/screening/sperm` | Ya | Screening calon ayah (kualitas sperma) |
| GET | `/screening/history` | Ya | Riwayat hasil screening |

Isi input mengikuti fitur dataset model ML. Contoh di bawah hanya ilustrasi.

**POST /screening/pcos** (contoh input)

```json
{ "age": 25, "cycle_length": 40, "weight": 60, "height": 160, "acne": true, "hair_growth": false }
```

**POST /screening/sperm** (contoh input)

```json
{ "age": 28, "smoking": false, "sitting_hours": 8, "alcohol": false }
```

Respons 200 (kedua endpoint):

```json
{
  "success": true,
  "data": {
    "result": "risiko_tinggi",
    "disclaimer": "Hasil ini hanya indikasi awal, bukan diagnosis. Konsultasikan dengan dokter."
  }
}
```

### 3.5 Rekomendasi

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| GET | `/recommendations?type=food&result=risiko_tinggi` | Ya | Rekomendasi makanan atau vitamin berdasarkan hasil |
| GET | `/recommendations/exercise` | Ya | Rekomendasi senam atau gerakan (mode promil) |

Nilai `type`: `food`, `vitamin`, `exercise`.

### 3.6 Cerita Pejuang Garis 2

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| GET | `/stories` | Ya | Daftar cerita |
| POST | `/stories` | Ya | Tulis cerita |

**POST /stories**

```json
{ "title": "Perjalanan kami", "content": "Isi cerita..." }
```

### 3.7 Pengingat KB Pil

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| GET | `/reminders` | Ya | Daftar pengingat |
| POST | `/reminders` | Ya | Buat pengingat |
| PATCH | `/reminders/:id` | Ya | Ubah jam atau aktif/nonaktif |
| DELETE | `/reminders/:id` | Ya | Hapus pengingat |

**POST /reminders**

```json
{ "time": "20:00", "active": true }
```


### 3.8 Deteksi Tespek (Pengolahan Citra Digital)

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| POST | `/tespek/detect` | Ya | Upload foto tespek, mengembalikan hasil deteksi |

Request: `multipart/form-data` dengan field `image` (jpg atau png).

Respons 200:

```json
{
  "success": true,
  "data": {
    "result": "positif",
    "disclaimer": "Hasil pembacaan otomatis, konfirmasi dengan dokter."
  }
}
```

Nilai `result` mengikuti label model (misalnya `positif` atau `negatif`).

**Alur:**

```
Flutter → NestJS → (HTTP internal) → Container Python (OpenCV + SVM) → hasil → NestJS → Flutter
```

Container Python hanya bisa diakses NestJS lewat network Docker, tidak dibuka ke luar. Pipeline citra: baca gambar, konversi HSV, segmentasi warna merah, enhancement, resize 64x64, normalisasi, lalu klasifikasi SVM.

## 4. Struktur Database

| Tabel | Kolom |
|---|---|
| `users` | id, name, email, password (hash), mode, created_at |
| `cycles` | id, user_id, start_date, end_date, created_at |
| `screenings` | id, user_id, type (pcos/sperm/tespek), input (json), result, created_at |
| `recommendations` | id, type, condition, content |
| `stories` | id, user_id, title, content, created_at |
| `reminders` | id, user_id, time, active |

Relasi: `cycles`, `screenings`, `stories`, dan `reminders` terhubung ke `users` lewat `user_id`.

## 5. Keamanan

- Password disimpan sebagai hash (bcrypt), tidak pernah dikirim balik di respons.
- Setiap user hanya bisa mengakses datanya sendiri (dicek dari `user_id` di token).
- Konfigurasi sensitif (password database, secret JWT) disimpan di file `.env` dan tidak diunggah ke GitHub.
- Hasil screening selalu disertai disclaimer: indikasi awal, bukan diagnosis.

## 6. Transaksi Database (ACID)

PostgreSQL mendukung prinsip ACID. Operasi yang melibatkan lebih dari satu langkah dibungkus dalam satu transaksi.

| Prinsip | Arti | Penerapan di Ovulla |
|---|---|---|
| **Atomicity** | Semua langkah berhasil, atau semuanya dibatalkan (rollback) | Register: simpan user dan pengaturan awal dalam satu transaksi. Screening: simpan input dan hasil sekaligus |
| **Consistency** | Data selalu memenuhi aturan database | Primary key, foreign key `user_id`, `UNIQUE` pada email, `NOT NULL`, ditambah validasi `class-validator` |
| **Isolation** | Transaksi yang berjalan bersamaan tidak saling mengganggu | Dua request yang mencatat siklus pada waktu hampir sama tidak merusak data (default PostgreSQL: Read Committed) |
| **Durability** | Data yang sudah di-commit tidak hilang | Data tetap ada setelah restart, dan volume Docker `db_data` menjaga data walau container dihapus |

Contoh transaksi di TypeORM:

```ts
await dataSource.transaction(async (manager) => {
  const user = await manager.save(User, userData);
  await manager.save(Setting, { user_id: user.id });
});
```

Jika salah satu `save` gagal, keduanya dibatalkan.

## 7. Rencana Pengerjaan

| Tahap | Pekerjaan |
|---|---|
| 1 | Koneksi NestJS ke PostgreSQL (TypeORM) |
| 2 | Auth (register, login, JWT) |
| 3 | User dan mode |
| 4 | Menstruasi dan hitung ovulasi |
| 5 | Screening, deteksi tespek, dan integrasi model ML (fertility, PCOS, citra) |
| 6 | Rekomendasi, cerita, pengingat KB, saran gender anak |
| 7 | Testing dan deploy ke VPS |
