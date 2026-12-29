---
reviewed: false
title: "Panduan Penerjemah"
summary: "Cara menerjemahkan situs web ke bahasa baru atau memperbarui terjemahan yang sudah ada."
---

Panduan ini menjelaskan cara menerjemahkan situs web ke bahasa baru atau memperbarui terjemahan yang sudah ada. Tidak diperlukan pengetahuan pemrograman — Anda hanya perlu mengedit file teks Markdown (`.md`).

## Cara Kerja Terjemahan

Setiap bahasa memiliki foldernya sendiri di bawah `content/`:

```
content/
  en/          ← English
  tr/          ← Türkçe
  de/          ← Deutsch
  fr/          ← Français
  sq/          ← Shqip
  ar/          ← العربية
  id/          ← Bahasa Indonesia
  ur/          ← اردو
  bs/          ← Bosanski
  es/          ← Español
  fa/          ← فارسی
```

Struktur folder di dalam setiap direktori bahasa harus identik. Hugo mencocokkan halaman antar bahasa berdasarkan jalur file-nya. Misalnya, berikut ini semuanya adalah terjemahan dari halaman yang sama:

```
content/en/onsoz/_index.md
content/tr/onsoz/_index.md
content/de/onsoz/_index.md
```

### Materi sumber

- Gunakan bahasa asli/sumber jika tersedia. Jangan menerjemahkan dari versi yang sudah diterjemahkan ketika sumber aslinya ada.
- Beberapa konten memiliki sumber/asal yang disebutkan secara khusus. Misalnya, `tr_ism` menunjukkan materi yang berasal dari bahasa Turki (`tr`), sehingga halaman `content/*/tr_ism/` harus diterjemahkan langsung dari `content/tr/tr_ism/`.
- File pelajaran/data bersama juga dapat termasuk ke dalam sumber tersebut (misalnya `data/tr_ism/`). Jangan menerjemahkan atau menduplikasi data tersebut per bahasa kecuali data sumbernya sendiri berubah; halaman merujuknya melalui shortcode `datatable`.
- Untuk halaman umum situs web tanpa asal-usul tertentu, gunakan bahasa Inggris (`content/en/`) sebagai referensi kecuali pengelola menentukan sumber lain.

## Menerjemahkan Konten yang Sudah Ada

### Langkah 1: Temukan file sumber

Mulailah dari file sumber, bukan dari terjemahan turunannya.

- Untuk halaman `tr_ism`, gunakan file Turki di bawah `content/tr/tr_ism/` sebagai sumber.
- Untuk halaman lainnya, gunakan file Inggris di bawah `content/en/` sebagai referensi kecuali diberi tahu sebaliknya.

Contoh — `content/en/onsoz/_index.md`:

```markdown
---
reviewed: false
draft: false
title: 'Preface'
summary: "The purpose of Ummu Mektum Academy: enabling the visually impaired to learn the Quran through Braille."
---

In the name of Allah...
```

### Langkah 2: Buat file terjemahan

Salin file ke jalur yang sama di bawah direktori bahasa Anda dan terjemahkan isinya:

```markdown
---
reviewed: false
draft: false
title: 'Önsöz'
summary: "Ümmü Mektum Akademi'nin amacı: görme engellilerin Kur'an'ı Braille ile öğrenebilmesi."
---

Rahman ve Rahim olan Allah'ın adıyla...
```

Aturan:
- **Terjemahkan** nilai front matter yang terlihat oleh pengguna seperti `title`, `description`, dan `summary` (jika ada), serta terjemahkan teks isi dari sumbernya.
- **Pertahankan** `weight`, `draft`, dan bidang non-teks lainnya tidak berubah.
- **Pertahankan** `reviewed` apa adanya kecuali manusia telah meninjau halaman terjemahan tersebut; terjemahan AI/belum ditinjau harus tetap `reviewed: false`.
- **Pertahankan** shortcode seperti `{{</* sections */>}}` dan `{{</* datatable ... */>}}` persis seperti semula (jangan diterjemahkan).
- **Jangan** mengganti nama file — nama file harus cocok di semua bahasa.
- Untuk konten berasal dari sumber tertentu seperti `tr_ism`, pertahankan jalur/nama data sumber bersama apa adanya (misalnya `data/tr_ism/...`) kecuali data sumbernya sendiri berubah.

### Langkah 3: File indeks bagian

Bagian (folder) memiliki file khusus `_index.md`. File ini juga harus diterjemahkan. Contoh:

Bahasa Inggris — `content/en/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabic Braille Reading Notes'
summary: "Quran Braille reading rules: direction, vowel writing and important notes."
---

## Reading Direction
...
```

Bahasa Jerman — `content/de/general_reading_notes/_index.md`:
```markdown
---
reviewed: false
title: 'Arabische Braille-Lesehinweise'
summary: "Braille-Leseregeln für den Koran: Richtung, Vokalsetzung und wichtige Hinweise."
---

## Leserichtung
...
```

Baris `{{</* sections */>}}` secara otomatis membuat daftar halaman anak. Selalu pertahankan baris ini.

## Menambahkan Bahasa Baru

Jika bahasa Anda belum didukung, ikuti langkah-langkah ini.

### 1. Tambahkan konfigurasi bahasa

Tambahkan blok bahasa ke `config/_default/hugo.yaml`:

```yaml
languages:
  # ... existing languages ...
  ar:
    label: العربية
    weight: 5
    title: "Ummu Mektum Academy"
    contentDir: content/ar
    languageDirection: rtl    # only for RTL languages
    params:
      description: "تعلم قراءة القرآن الكريم بطريقة برايل"
```

Kemudian buat file menu yang sesuai `config/_default/menus.ar.yaml` (salin yang sudah ada seperti `menus.en.yaml` dan terjemahkan nilai `name`). Pertahankan nilai `pageRef` tidak berubah. Ini wajib; tanpanya navigasi situs untuk bahasa tersebut akan hilang/tidak lengkap.

Pengalihan (redirect) root di `layouts/alias.html` membaca bahasa Hugo yang dikonfigurasi secara otomatis, jadi biasanya tidak memerlukan perubahan kode. Pastikan bahasa baru muncul dalam pengalihan root yang dihasilkan.

### 2. Buat file string UI

Buat `i18n/<lang>.toml` dengan terjemahan string UI. Salin `i18n/en.toml` dan terjemahkan setiap nilai `other`, misalnya:

```toml
[show_list]
other = "عرض كقائمة"
```

Tema Ananke sudah menyertakan terjemahan UI untuk banyak bahasa di `themes/ananke/i18n/`. File `i18n/<lang>.toml` Anda hanya perlu berisi string yang belum ada atau yang ingin Anda timpa.

### 3. Buat direktori konten

Cerminkan struktur yang sudah ada (gunakan `content/en/` sebagai referensi struktural):

```
content/ar/
  _index.md
  onsoz/
    _index.md
  general_reading_notes/
    _index.md
  braille_dots/
    _index.md
  all_symbols/
    _index.md
  kuwaiti_system/
    _index.md
  tr_ism/
    _index.md
    02-lect1/
      _index.md
    ...
```

### 4. Terjemahkan halaman beranda

Halaman beranda adalah `content/<lang>/_index.md`. Ikuti struktur halaman beranda sumber (untuk proyek ini mencakup doa pembuka, pendahuluan, dan daftar pelajaran) daripada mengarang tata letak baru. Pertahankan tautan/jalur dan shortcode tetap utuh, dan terjemahkan teks yang terlihat.

### 5. Terjemahkan semua halaman lainnya

Kerjakan setiap file `.md`, dengan menerjemahkan `title` dan teks isi sambil menjaga struktur file dan shortcode tetap utuh.

## Daftar Periksa Terjemahan

Untuk setiap bahasa, pastikan:

- [ ] `config/_default/hugo.yaml` — blok bahasa ditambahkan (`label`, `weight`, `title`, `contentDir`, `params.description`, `languageDirection` jika diperlukan)
- [ ] `config/_default/menus.<lang>.yaml` — label menu diterjemahkan, nilai `pageRef` tidak berubah
- [ ] `i18n/<lang>.toml` — semua string UI dari `i18n/en.toml` diterjemahkan (termasuk `contribute`)
- [ ] `content/<lang>/_index.md` — halaman beranda diterjemahkan
- [ ] `content/<lang>/contribute.md` dan `content/<lang>/translation.md` — diterjemahkan
- [ ] Setiap `_index.md` bagian dan halaman daun diterjemahkan (mencerminkan struktur `content/en/`)
- [ ] Halaman `content/<lang>/tr_ism/` diterjemahkan dari sumber Turki (`content/tr/tr_ism/`), bukan dari terjemahan lain
- [ ] `reviewed: true` ditetapkan hanya setelah tinjauan manusia; pertahankan `false` untuk terjemahan AI/belum ditinjau
- [ ] Pengalihan bahasa root berfungsi untuk bahasa baru (lihat "Deteksi Bahasa Otomatis")

Jika pekerjaan konfigurasi (`hugo.yaml`, `menus.<lang>.yaml`, atau `i18n/<lang>.toml`) belum dilakukan, terjemahan belum sepenuhnya terintegrasi ke dalam situs.

## Referensi Format File

Semua file konten adalah Markdown dengan front matter YAML:

```markdown
---
title: "Judul terjemahan"    ← TERJEMAHKAN ini
weight: 1                    ← BIARKAN apa adanya
description: "Opsional"      ← TERJEMAHKAN jika ada
reviewed: false              ← BIARKAN apa adanya sampai seseorang memeriksanya
---

Teks isi terjemahan di sini.

{{</* sections */>}}          ← BIARKAN apa adanya (jangan diterjemahkan)
```

## Deteksi Bahasa Otomatis

Halaman root (`/`) dihasilkan dari `layouts/alias.html`. Untuk halaman beranda/root, halaman ini:

- Membangun daftar bahasa yang didukung dari situs Hugo yang dikonfigurasi (`hugo.Sites`).
- Menggunakan `localStorage["preferred-lang"]` jika itu adalah bahasa yang didukung.
- Jika tidak, memeriksa bahasa browser (`navigator.languages` / `navigator.language`) dan memilih kode bahasa dasar pertama yang didukung.
- Kembali ke bahasa default situs.
- Menyimpan bahasa yang dipilih di `localStorage` dan mengalihkan ke `/<lang>/`.

Saat menambahkan bahasa, pastikan kode bahasa di konfigurasi Hugo cocok dengan folder/kode tempat pengguna harus mendarat (misalnya `tr`, `en`, `de`, `fr`, `sq`, `ar`, `id`, `ur`, `bs`, `es`, `fa`). Jika Anda memperkenalkan varian regional atau alias, perbarui `layouts/alias.html` sesuai dengan itu.

## Tips

- Gunakan sumber kebenaran yang sebenarnya: bahasa Turki untuk `tr_ism`, selain itu bahasa Inggris kecuali ditentukan lain.
- Terjemahan yang dibuat AI dimulai dengan `reviewed: false`, yang menampilkan lencana "belum ditinjau". Tetapkan ke `true` hanya setelah manusia memeriksa halaman tersebut.
- Nama file dan folder tidak pernah diterjemahkan — hanya konten di dalam file.
- Anda dapat melihat pratinjau pekerjaan Anda secara lokal dengan menjalankan `hugo server --environment development` dan membuka `http://localhost:1313/<lang>/`.
- Jika halaman belum diterjemahkan, halaman itu memang tidak akan muncul di navigasi bahasa tersebut. Tidak perlu membuat file placeholder.
- Pengalih bahasa di header selalu menautkan ke halaman beranda setiap bahasa, sehingga pengunjung tetap dapat berpindah bahasa meskipun halaman tertentu belum diterjemahkan.

Untuk cara lain membantu, lihat [Berkontribusi]({{< relref "contribute.md" >}}).
