SmartBlock DS 2.0 — Production | Backend 1.2.7

Upload seluruh file frontend ke folder publikasi SmartBlock-ID (kecuali README opsional). Jangan upload ke SmartBlock-Dev.
Backup commit Production terlebih dahulu. Cocokkan API URL pada sb-config dengan index.html Production yang sedang berjalan; paket menggunakan URL dari paket PROD v1.2.7 sebelumnya. Jangan gunakan URL UAT.
Tidak perlu upgradeV127, Code.gs, atau migrasi database.
Manifest mempertahankan id, start_url, scope dari PWA Production sebelumnya. Ikon lama mungkin masih tersimpan pada perangkat.
Pastikan deployment Actions berhasil, Ctrl+F5, periksa Console/Manifest, login dan uji ketiga role, kas, verifikasi dan PWA. Rollback dengan revert commit frontend bila ada kendala.
Optimasi performa v1.3.0 belum termasuk.
