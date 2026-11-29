# Setup Kiri — link HTTPS publik

[Kiri](https://runkiri.com/) adalah runtime container alternatif Docker Desktop, tapi untuk
boilerplate ini kita memakai fitur **Share** untuk membuka port lokal ke Internet. Tidak perlu
Dockerfile, image, atau container — jadi tidak ada advisory CVE yang perlu diperbaiki.

## Prasyarat

- Kiri terpasang dan **sedang berjalan** (GUI, atau `brew install --cask libracoder/kiri/kiri`).
- Dependensi project sudah terpasang (`bun install` atau `npm install`).

## Langkah

```bash
npm run start        # http://localhost:4200
kiri share 4200      # link HTTPS publik *.runkiri.cloud
```

Buka URL yang diberikan Kiri. Link aktif selama `npm run start` dan Kiri tetap berjalan.

## Opsi

- Nama stabil: `kiri share reserve <name>`, lalu `kiri share 4200 <name>` →
  `<name>.runkiri.cloud`.
- HTTPS lokal: Kiri juga menjawab `<name>.kiri.localhost` tanpa share publik.
- Cek status share: `kiri share status`.

## Catatan

- Jika port 4200 dipakai proses lain, ganti port di `npm run start -- --port <port>` dan sesuaikan
  nomor pada `kiri share <port>`.
- Jika Kiri bilang "stopped", nyalakan dulu dari window Kiri sebelum menjalankan `kiri share`.
- Untuk produksi, deploy `dist/angular-clean-setup/browser` ke static host dengan SPA fallback;
  Kiri Share dipakai untuk demo/development.

## Referensi

- [`backend.md`](backend.md) — konfigurasi API, proxy, dan CORS saat backend nyata tersedia.
- [`architecture.md`](architecture.md) — struktur project dan alur data.
