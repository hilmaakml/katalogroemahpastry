# Roemah Pastry: katalog kue

Website katalog statis (Vite + React + Tailwind CSS) untuk jajanan pasar per pcs dan bolu per loyang. Tidak ada backend: semua data ada di `src/data/*.json`. Pelanggan memesan lewat WhatsApp.

## Menjalankan

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # hasil statis di folder dist/
npm run preview   # cek hasil build di http://localhost:4173
```

Butuh Node.js 18 atau lebih baru.

## Struktur folder

```
public/
  images/            foto produk, placeholder.svg, og-image.jpg (preview link 1200×630)
  favicon.svg, apple-touch-icon.png, robots.txt
src/
  data/              store.json, products.json, categories.json  ← yang biasa diedit
  lib/               format.js (Rupiah + satuan), whatsapp.js (link wa.me), catalog.js (filter + search)
  hooks/             useCatalogFilter.js, useModalBehavior.js (kunci scroll, focus trap, Esc)
  components/
    ui/              Button, Card, Chip, Tag, Icon  ← komponen dasar yang dipakai ulang
    layout/          Header, Footer, FloatingWhatsApp
    sections/        Hero, Catalog, StoreInfo
    catalog/         SearchBar, CategoryChips, ProductGrid, ProductCard, EmptyState
    product/         ProductDetail (modal/bottom sheet), ProductImage, VariantList
tailwind.config.js   token warna (brown, tan, cream, accent, ink, wa), font, radius, shadow
.env                 VITE_SITE_URL (domain website, untuk og:image)
```

## Skema JSON

### `src/data/store.json`

| Field | Isi |
|---|---|
| `name` | Nama toko |
| `tagline` | Kalimat pendek, tampil di footer |
| `whatsapp` | Nomor WA format `62xxx`: tanpa `+`, tanpa `0` di depan. `081234567890` ditulis `6281234567890` |
| `whatsappGreeting` | Pesan awal saat pelanggan membuka chat |
| `address` | Alamat lengkap |
| `mapsUrl` | Link Google Maps (opsional, kosongkan `""` jika tidak ada) |
| `minimumOrder` | Catatan minimal order (opsional, kosongkan `""` untuk menyembunyikan) |
| `hours` | Daftar `{ "days": "Senin – Jumat", "time": "08.00 – 17.00" }` |
| `instagram` | `{ "handle": "@akun", "url": "https://instagram.com/akun" }` |

### `src/data/categories.json`

```json
[{ "id": "jajanan-asin", "label": "Jajanan Asin" }]
```

`id` dipakai oleh produk (huruf kecil, pakai tanda hubung). `label` adalah teks pada chip filter. Urutan chip mengikuti urutan di file.

### `src/data/products.json`

```json
{
  "id": "nona-manis",
  "name": "Nona Manis",
  "category": "jajanan-manis",
  "description": "",
  "image": "/images/nona-manis.webp",
  "unit": "pcs",
  "variants": [
    { "label": "Besar", "price": 2000 },
    { "label": "Kecil", "price": 1500 }
  ],
  "tags": ["Best Seller"],
  "available": true
}
```

| Field | Wajib | Catatan |
|---|---|---|
| `id` | ya | Unik, huruf kecil dan tanda hubung |
| `name` | ya | Nama yang tampil dan dipakai untuk pencarian |
| `category` | ya | Harus sama dengan salah satu `id` di `categories.json` |
| `description` | tidak | Tampil di detail produk. Kosong (`""`) berarti tidak ditampilkan |
| `image` | tidak | Path dari folder `public`, mis. `/images/nona-manis.webp`. Kosong atau file hilang otomatis memakai placeholder |
| `unit` | ya | `"pcs"` atau `"loyang"`. Tampil di setiap harga: `Rp2.000 / pcs` |
| `variants` | ya | Minimal 1 item. Produk tanpa varian: `[{ "label": "", "price": 2000 }]`. `price` berupa angka tanpa titik. `null` menampilkan "Hubungi kami" |
| `tags` | tidak | Label kecil di pojok foto, mis. `["Best Seller"]` |
| `available` | ya | `false` meredupkan foto dan menampilkan label "Sedang tidak tersedia" |

Harga di kartu: satu harga tampil `Rp2.500 / pcs`. Beberapa harga tampil `Mulai Rp1.500 / pcs` (harga terendah).

## Menambah produk

1. Simpan foto di `public/images/`. Rekomendasi: **WebP**, **persegi 1:1** (mis. 600×600 px), di bawah 100 KB. Bisa dikonversi gratis di squoosh.app.
2. Salin satu objek produk di `src/data/products.json`, lalu ubah isinya. Hati-hati dengan tanda koma antar objek.

## Menambah kategori

Tambahkan `{ "id": "...", "label": "..." }` ke `src/data/categories.json`. Chip filter langsung muncul; tidak perlu mengubah kode.

## Mengganti nomor WhatsApp

Ubah `whatsapp` di `src/data/store.json`, misalnya `"6281234567890"`. Semua tombol WA (tombol mengambang, hero, Info Toko, detail produk) memakai nomor ini.

## Deploy ke Vercel

1. Push project ke GitHub.
2. Di vercel.com pilih **Add New → Project**, lalu import repo-nya. Framework terdeteksi sebagai Vite (build `npm run build`, output `dist`; sudah diatur di `vercel.json`).
3. Setelah domain final diketahui, ubah `VITE_SITE_URL` di `.env` (atau di Vercel: **Settings → Environment Variables**), lalu deploy ulang. Nilai ini dipakai untuk `og:image`, sehingga preview link di WhatsApp menampilkan gambar.
4. Untuk mengganti gambar preview, timpa `public/images/og-image.jpg` (1200×630, JPG/PNG; WhatsApp tidak membaca SVG).

Setiap perubahan JSON yang di-push ke GitHub akan otomatis di-deploy ulang oleh Vercel.

## Catatan desain

- Palet: `brown` #8A5F41 (header, hero, footer, garis tombol), `tan` #A77F60 (garis card dan pemisah), `cream` #EBE2CC (latar halaman), `accent` #CCD67F (tombol utama, tag, chip, latar Info Toko).
- Semua teks di latar terang memakai `ink` #5C3D28, versi lebih gelap dari `brown`. `brown` di atas `cream` hanya 4.42:1 dan di atas `accent` 3.56:1, di bawah batas WCAG 4.5:1; `ink` mencapai 7.78:1 dan 6.27:1.
- `tan` tidak dipakai untuk teks (2.86:1 di atas `cream`).

- Warna WhatsApp memakai `#1E7E4A`, bukan `#25D366`. Ikon putih di atas `#25D366` hanya 1.98:1, di bawah batas WCAG 3:1 untuk ikon.
- Tombol WA mengambang disembunyikan saat detail produk terbuka, karena modal punya tombol WA sendiri.

## Untuk fase pemesanan berikutnya

- `ProductDetail` menerima prop `actions` (render function yang menerima produk). Sekarang berisi tombol "Tanya kue ini via WhatsApp"; nanti bisa diganti tombol tambah ke keranjang.
- Logika data ada di `src/lib/` dan terpisah dari komponen, sehingga sumber data bisa dipindah ke API tanpa mengubah UI.
- `id` produk, `unit`, dan `variants[].label` bisa langsung dipakai sebagai kunci item keranjang.
