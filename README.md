# Birthday For Mas Yusfi — reconstructed project

Project Next.js hasil rekonstruksi dari deployment Cloudflare Pages `55908762` dan pemeriksaan silang deployment `eda72cca`.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Pemeriksaan dan build

```bash
npm run typecheck
npm run build
```

Project memakai Next.js static export. Hasil produksi akan berada di folder `out/`.

## Deploy ke Cloudflare Pages

Setelah build berhasil:

```bash
npx wrangler pages deploy out --project-name birthday-for-mas-yusfi
```

## Catatan recovery

- Source TypeScript/React asli tidak tersedia di Cloudflare deployment. Komponen dan konfigurasi di project ini direkonstruksi dari HTML SSR, JavaScript bundle, CSS, dan aset yang berhasil diunduh. Ini bukan salinan byte-per-byte source asli.
- Deployment `55908762` dipakai sebagai basis utama karena stylesheet-nya memuat penyempurnaan tambahan dibanding `eda72cca`.
- Gaya, layout, warna gelap dengan aksen oranye, font Cormorant Garamond lokal, teks, susunan bagian, opening gate, interaksi tombol lilin, serta player YouTube dipulihkan berdasarkan bundle produksi.
- Galeri tidak ditampilkan karena konfigurasi deployment yang berhasil dipulihkan berisi `photos: []`. File `placeholder-w900.webp` disimpan hanya sebagai aset recovery; file itu bukan foto Mas Yusfi.
- Teacher Corner tidak direkonstruksi karena deployment Yusfi tidak merender bagian tersebut.
- Pemutaran YouTube membutuhkan koneksi internet dan dapat tunduk pada kebijakan autoplay browser.
# birthday-card
