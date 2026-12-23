# Lumora

Toko busana online: Next.js, React, Tailwind CSS, dua bahasa (Indonesia dan Inggris).

## Menjalankan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev
```

Buka alamat `Local:` yang tampil di terminal (biasanya http://localhost:3000; jika port itu terpakai, Next.js memilih port lain).

| Perintah | Fungsi |
|---|---|
| `npm run dev` | mode pengembangan |
| `npm run build` | build produksi |
| `npm start` | menjalankan hasil build |
| `npm run lint` | cek lint |
| `npm run typecheck` | cek tipe |

## Struktur

```
app/[locale]/      Halaman saja (routing): (shop), (account), (focus)
features/<domain>/ home, catalog, cart, wishlist, order, account, auth, content
  components/      Tampilan milik domain
  hooks/ stores/   React hooks dan state di browser (zustand)
  services/        Akses data; nanti diganti panggilan HTTP
  data/            Data dummy
  types/ utils/    Tipe khusus domain dan fungsi murni
components/        Dipakai lintas domain: ui/ (base component), layout/, common/, forms/, motion/, splash/
types/             Bentuk data per domain
hooks/ lib/ config/ i18n/
assets/images/     banners, products, models, campaigns, collections, stores
messages/          Teks Indonesia dan Inggris
public/            File statis
proxy.ts           Pengarah bahasa (/id, /en)
```

Gambar `models/model-N` menampilkan `products/product-N`.
Sub-folder hanya dibuat jika ada isinya. Halaman di `app/` merangkai komponen;
logika ditaruh di `features/`.

## Status

Data masih dummy dan belum ada backend. Login, pembayaran, voucher, dan buletin belum berfungsi.
Keranjang dan wishlist disimpan di browser.

Saat backend sudah ada (repo terpisah), ganti isi fungsi di `features/*/services/` dengan panggilan HTTP.
Harga dan stok wajib divalidasi ulang di server.

## Backend

Data katalog, akun, dan pesanan datang dari backend `lumora-api` (`../lumora-api`), yang harus berjalan lebih dulu (saat `next dev` dan `next build`).

```bash
cp .env.example .env.local   # API_URL, default http://127.0.0.1:8080
```

Tidak ada lagi data contoh lokal. Tipe data dari kontrak ada di `types/contract.ts` (dihasilkan oleh `npm run sync` di Data-Contract-Lumora). Teks hukum (S&K, privasi) dan halaman Tentang masih dari berkas lokal karena isinya di backend belum lengkap.

## Hak cipta

© 2026 Fauzi Septiansyah dan kontributor. Semua hak dilindungi. Kode ini hanya untuk dilihat, tidak boleh disalin, diubah, disebarkan, atau digunakan ulang tanpa izin tertulis.
