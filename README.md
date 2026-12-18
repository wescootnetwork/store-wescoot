# WESCOOT STORE

Starter website WESCOOT STORE dengan desain Purple Premium menggunakan Next.js App Router, TypeScript, dan CSS responsif.

## Katalog rank saat ini

- VIP — Rp30.000: `/kit vip`, 5 homes.
- Divine — Rp40.000: `/kit divine`, 10 homes.
- Ultimate — Rp72.000: `/kit ultimate`, 15 homes, 10 Legend Keys, 10 King Keys.
- Heroic — Rp150.000: `/kit heroic`, 20 homes, 10 Legend Keys, 10 King Keys.
- Semua rank permanen.

## Menjalankan di komputer

1. Install Node.js versi LTS.
2. Ekstrak ZIP ini.
3. Buka folder proyek di VS Code.
4. Jalankan terminal di folder proyek, lalu:

   ```bash
   npm install
   npm run dev
   ```

5. Buka http://localhost:3000

## Deploy ke Vercel

1. Upload folder proyek ke repository GitHub.
2. Login ke Vercel dan pilih **Add New → Project**.
3. Import repository GitHub tersebut.
4. Klik **Deploy**.
5. Setelah berhasil, tambahkan `store.wescoot.xyz` pada Project → Settings → Domains.
6. Ikuti record DNS yang ditampilkan Vercel. Jangan menghapus record Minecraft yang sudah ada di Cloudflare.

## Catatan penting

Ini adalah **desain frontend / landing page**. Tombol beli masih mengarah ke bagian informasi pembelian; checkout, login, database, dashboard admin, Midtrans, webhook, dan integrasi otomatis ke Minecraft/LuckPerms belum dibuat. Jangan memasukkan secret key, password database, token, atau kredensial server ke kode frontend.
