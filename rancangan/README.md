# Fajar di The Capital

Konsep situs penggemar Epic Conquest 2. Buka [prototipe interaktif](Epic-Conquest-2.html) di browser. Gambar, font, gerakan, dan musik sudah ada dalam satu file. Trailer di YouTube serta halaman Google Play dan Steam memerlukan koneksi internet.

[Lihat komposisi desktop dan HP](pratinjau/gambaran.jpg) · [Tonton tur 31 detik](pratinjau/tur.mp4) · [Baca rancangan lima halaman](Konsep.pdf)

## Alur yang bisa dicoba

1. **Beranda** menampilkan istana dari tebing. Pilih fajar, senja, atau malam di kiri bawah. Ikon di sebelah tombol Unduh mengatur musik dan gerak latar. Musik mulai dalam keadaan mati.
2. **Karakter** memperkenalkan Claris, Chase, dan Amy lewat lambang kaca patri. Pilih nama atau geser gambar di HP.
3. **Dunia** memuat panorama The Capital, Kalem Woods, dan Danos Desert. Ketuk gambar kecil untuk berpindah wilayah.
4. **Cara bermain** memberi tiga poin untuk mencoba kombinasi atribut. Tekan Ulangi untuk mengembalikan semua poin. Simulasi ini berdiri sendiri dan tidak terhubung ke akun game.
5. **Unduh** membuka pilihan toko untuk Android dan PC Windows.

## Pilihan visual

Judul, ajakan utama, dan trailer berada di sisi kiri layar desktop. Di layar HP, bagian itu pindah ke bawah istana agar penjelajah tetap terlihat. Cinzel dipakai untuk judul, Plus Jakarta Sans untuk teks dan navigasi. Biru gelap `#0d1b33` menopang teks gading `#fff6dc` dan aksen emas `#f8d390`.

Kabut, cahaya, syal, dan jubah bergerak lembut di beranda. Pergantian waktu berlangsung 800 milidetik dan panorama wilayah memudar selama 600 milidetik. Pengaturan pengurangan gerak di perangkat menjeda animasi latar dan menyingkat transisi.

Ilustrasi penjelajah, lambang, panorama, dan musik merupakan kreasi orisinal untuk konsep ini. Nama serta cerita singkat membantu membayangkan isi situs. Epic Conquest 2 adalah karya Gaco Games. Konsep ini belum diterbitkan sebagai situs resmi.

## Berkas yang bisa disunting

- [Tata letak dan teks](../public/rancangan/index.html), [gaya dan animasi](../public/rancangan/gaya.css), serta [interaksi](../public/rancangan/gerak.js) disimpan terpisah dari halaman utama Next.js. Dengan server proyek berjalan, alamatnya `/rancangan/index.html`.
- [Arsip sumber ilustrasi dan musik](Sumber-ilustrasi.zip) menyertakan panduan render, SVG, skrip Python, dan lisensi font yang diperlukan. Syal dan jubah yang dianimasikan berada di dalam SVG pada berkas HTML. Lisensi kedua font situs ada di `public/rancangan/assets/fonts/`.
- Setelah menyunting versi sumber, jalankan `node rancangan/kemas.mjs` dari direktori proyek untuk memperbarui HTML mandiri. Tangkapan layar, video, dan PDF merekam versi rancangan ini dan tidak ikut diperbarui oleh perintah tersebut.
