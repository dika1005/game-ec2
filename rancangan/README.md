# Fajar di The Capital

Konsep situs penggemar Epic Conquest 2 dengan galeri delapan karakter dan 24 catatan tokoh pendukung. Buka [prototipe interaktif](Epic-Conquest-2.html) langsung di browser. Ilustrasi, font, interaksi, dan musik sudah tertanam dalam satu file sehingga pratinjau bisa dipakai tanpa internet. Trailer YouTube serta tautan Google Play, App Store, dan Steam memerlukan koneksi internet.

[Lihat gambaran keseluruhan](pratinjau/gambaran.jpg) atau [baca dokumen rancangan](Konsep.pdf).

## Alur yang bisa dicoba

1. **Beranda** menampilkan istana dari tebing. Pilih fajar, senja, atau malam di kiri bawah. Ikon di dekat tombol Unduh mengatur musik dan gerak latar. Musik mulai dalam keadaan mati. Delapan wajah kecil membuka profil karakter secara langsung.
2. **Karakter** memuat Claris, Chase, Amy, Alaster, Edna, Louisa, Elze, dan Zerav. Masing-masing memiliki potret, cerita singkat, peran, dan satu kemampuan. Pilih wajah, tekan tombol sebelumnya atau berikutnya, atau geser pada ilustrasi di HP. Saat fokus berada pada pilihan karakter, tombol arah, Home, dan End juga bisa digunakan.
3. **Potret besar** terbuka saat ilustrasi karakter diketuk. Geser atau gunakan tombol panah untuk melihat potret lain. Tombol tutup, Escape, atau ketukan di luar area potret mengembalikan pengunjung ke galeri. Pilihan terakhir tetap ditampilkan.
4. **Tokoh pendukung** membuka daftar 24 catatan yang bisa dicari berdasarkan nama, tempat, dan peran. Nama seperti Zero, Aina, Bella, atau Miria di dalam cerita juga membuka catatan terkait. Hasil yang sama persis dengan nama pencarian didahulukan. Gunakan tombol bersihkan untuk menampilkan semua catatan kembali.
5. **Dunia** memuat panorama The Capital, Kalem Woods, Danos Desert, Hargash, Volcano, Archipelago, dan Demon World. Ketuk gambar kecil atau geser pada panorama untuk berpindah wilayah.
6. **Cara bermain** menyediakan tiga poin untuk mencoba kombinasi STR, INT, DEX, AGI, dan VIT. Tekan Ulangi untuk mengembalikan semua poin. Simulasi ini tidak terhubung ke akun game.
7. **Unduh** membuka pilihan Google Play untuk Android, App Store untuk iPhone dan iPad, serta Steam untuk PC Windows.

Profil memiliki tautan sendiri. Misalnya, buka `Epic-Conquest-2.html#karakter-elze` untuk langsung melihat Elze. Pergantian pilihan di dalam galeri memperbarui alamat tanpa menambah langkah dalam riwayat browser.

## Gambar pratinjau

| Tampilan | Desktop | HP |
| --- | --- | --- |
| Beranda | [desktop.png](pratinjau/desktop.png) | [hp.png](pratinjau/hp.png) |
| Galeri karakter | [karakter.png](pratinjau/karakter.png) | [karakter-hp.png](pratinjau/karakter-hp.png) |
| Dunia (peta) | [dunia.png](pratinjau/dunia.png) | [dunia-hp.png](pratinjau/dunia-hp.png) |

[Daftar tokoh pendukung](pratinjau/tokoh.png) memperlihatkan pencarian dan ilustrasi kecilnya. [Gambaran gabungan](pratinjau/gambaran.jpg) merangkum tampilan utama.

[Lembar delapan karakter](pratinjau/semua-karakter.jpg) menampilkan seluruh potret dan peran dalam satu gambar. Detail ilustrasi dapat dilihat pada [potret besar desktop](pratinjau/potret.png) atau [potret besar HP](pratinjau/potret-hp.png). [Daftar tokoh versi HP](pratinjau/tokoh-hp.png) juga tersedia.

[Tur 31 detik](pratinjau/tur.mp4) disimpan sebagai arsip versi awal yang masih menampilkan tiga lambang kaca patri. Video tersebut belum memuat galeri delapan potret dan daftar tokoh pada rancangan sekarang.

## Pilihan visual

Judul, ajakan utama, dan trailer berada di sisi kiri layar desktop. Di layar HP, bagian itu berada di bawah istana agar penjelajah tetap terlihat. Cinzel digunakan untuk judul, sedangkan Plus Jakarta Sans digunakan untuk teks dan navigasi. Biru gelap `#0d1b33` menopang teks gading `#fff6dc` dan aksen emas `#f8d390`.

Galeri menempatkan potret besar di dalam bingkai emas. Latar dan warna aksennya mengikuti karakter yang dipilih. Potret tetap berupa ilustrasi statis. Ornamen, perubahan suasana, dan panorama melengkapi interaksi. Pengaturan pengurangan gerak dari perangkat menjeda gerakan latar dan menyingkat transisi.

Ilustrasi karakter merupakan interpretasi penggemar yang dibuat untuk konsep ini. Daftar pendukung memakai 16 potret kecil serta delapan lambang hias untuk tokoh yang rupanya belum dipastikan. Catatan tersebut merupakan pilihan tokoh untuk pratinjau dan belum mencakup seluruh NPC atau musuh di dalam game. Epic Conquest 2 adalah karya Gaco Games. Konsep ini belum diterbitkan sebagai situs resmi.

## Berkas yang bisa disunting

- [Tata letak dan teks](../public/rancangan/index.html), [gaya dan animasi](../public/rancangan/gaya.css), serta [interaksi](../public/rancangan/gerak.js) berada di `public/rancangan/`. Dengan server proyek berjalan, buka `/rancangan/index.html`.
- Potret utama tersimpan sebagai SVG di `public/rancangan/assets/potret/`. Potret kecil dan lambang pendukung tersimpan di `public/rancangan/assets/tokoh/`. Bingkai dan ornamen berada di `public/rancangan/assets/art/`. SVG dapat disunting langsung dengan editor vektor atau editor kode.
- [Arsip sumber ilustrasi dan musik](Sumber-ilustrasi.zip) mempertahankan skrip Python panorama, musik, dan lambang versi awal. Arsip juga memuat SVG potret serta tokoh dari versi sekarang. Generator Python untuk potret baru tidak tersedia di arsip. Panduan di dalamnya menjelaskan bagian yang dapat dirender ulang dan bagian yang disunting langsung.
- Font dan lisensinya tersedia di `public/rancangan/assets/fonts/` serta disertakan dalam arsip. Musik diputar setelah pengunjung menekan kontrolnya. Tidak ada pemanggilan API gambar atau biaya API dari prototipe.

Setelah menyunting versi sumber, jalankan perintah berikut dari direktori proyek untuk memperbarui HTML mandiri.

```sh
node rancangan/kemas.mjs
```

Gambar pratinjau, video, PDF, dan arsip sumber tidak diperbarui oleh perintah tersebut. Jika sumber diubah lagi, hasil ekspor yang bersangkutan perlu dibuat ulang agar isinya tetap sesuai.
