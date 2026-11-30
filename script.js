
/* BAGIAN 1: MENGHITUNG UMUR */

// Membuat fungsi untuk menghitung umur
function hitungUmur() {
    // Menyimpan tanggal lahir Rahmadani
    const tanggalLahir = new Date("2008-05-14");

    // Mengambil tanggal hari ini
    const hariIni = new Date();

    // Menghitung selisih tahun
    let umur = hariIni.getFullYear() - tanggalLahir.getFullYear();

    // Menghitung selisih bulan
    const selisihBulan = hariIni.getMonth() - tanggalLahir.getMonth();

    // Memeriksa apakah ulang tahun sudah lewat
    if (
        selisihBulan < 0 ||
        (selisihBulan === 0 && hariIni.getDate() < tanggalLahir.getDate())
    ) {
        umur--; // Mengurangi umur jika belum ulang tahun
    }

    // Mengambil tempat untuk menampilkan umur
    const tempatUmur = document.getElementById("umur");

    // Menampilkan hasil umur pada halaman
    tempatUmur.textContent = umur + " Tahun";
}

// Menjalankan fungsi menghitung umur
hitungUmur();


/* BAGIAN 2: MENAMPILKAN TANGGAL DAN WAKTU */

// Membuat fungsi untuk menampilkan tanggal dan waktu
function tampilkanTanggal() {
    // Mengambil waktu saat ini
    const sekarang = new Date();

    // Mengubah tanggal menjadi format Indonesia
    const waktuIndonesia = sekarang.toLocaleString("id-ID");

    // Mengambil bagian halaman untuk menampilkan waktu
    document.getElementById("tanggal").textContent =
        "Tanggal dan Waktu: " + waktuIndonesia;
}

// Menjalankan fungsi setiap satu detik
setInterval(tampilkanTanggal, 1000);

// Menampilkan waktu saat halaman pertama dibuka
tampilkanTanggal();


/* BAGIAN 3: MENGGANTI MODE TERANG DAN GELAP */

// Mengambil tombol mode gelap
const tombolMode = document.getElementById("tombolMode");

// Menambahkan perintah ketika tombol diklik
tombolMode.addEventListener("click", function () {
    // Mengaktifkan atau menonaktifkan class gelap
    document.body.classList.toggle("gelap");

    // Memeriksa apakah mode gelap sedang aktif
    if (document.body.classList.contains("gelap")) {
        // Mengubah tulisan tombol
        tombolMode.textContent = "Mode Terang";
    } else {
        // Mengembalikan tulisan tombol
        tombolMode.textContent = "Mode Gelap";
    }
});


/* BAGIAN 4: TOMBOL KEMBALI KE ATAS */

// Mengambil tombol kembali ke atas
const tombolAtas = document.getElementById("tombolAtas");

// Memeriksa posisi halaman ketika digulir
window.onscroll = function () {
    // Memeriksa apakah halaman sudah digulir lebih dari 200 piksel
    if (document.documentElement.scrollTop > 200) {
        // Menampilkan tombol kembali ke atas
        tombolAtas.style.display = "block";
    } else {
        // Menyembunyikan tombol jika masih di bagian atas
        tombolAtas.style.display = "none";
    }
};

// Menambahkan perintah ketika tombol diklik
tombolAtas.addEventListener("click", function () {
    // Mengembalikan halaman ke posisi paling atas
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* BAGIAN 5: VALIDASI FORMULIR PESAN */

// Mengambil formulir pesan
const formPesan = document.getElementById("formPesan");

// Mengambil tempat untuk menampilkan hasil
const hasil = document.getElementById("hasil");

// Menjalankan perintah ketika formulir dikirim
formPesan.addEventListener("submit", function (event) {
    // Mencegah halaman dimuat ulang
    event.preventDefault();

    // Mengambil isi kolom nama
    const nama = document.getElementById("nama").value.trim();

    // Mengambil isi kolom email
    const email = document.getElementById("email").value.trim();

    // Mengambil isi kolom pesan
    const pesan = document.getElementById("pesan").value.trim();

    // Memeriksa apakah ada kolom yang kosong
    if (nama === "" || email === "" || pesan === "") {
        // Menampilkan pesan jika kolom belum lengkap
        hasil.textContent = "Semua kolom harus diisi!";
        hasil.style.color = "red";
        return; // Menghentikan pemeriksaan berikutnya
    }

    // Memeriksa format alamat email
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Memeriksa apakah email sesuai format
    if (!polaEmail.test(email)) {
        // Menampilkan pesan jika email tidak sesuai
        hasil.textContent = "Format email belum benar!";
        hasil.style.color = "red";
        return; // Menghentikan pemeriksaan berikutnya
    }

    // Menampilkan pesan jika semua data sudah benar
    hasil.textContent = "Terima kasih, " + nama + "! Pesan berhasil diperiksa.";

    // Mengubah warna pesan menjadi hijau
    hasil.style.color = "green";

    // Mengosongkan formulir setelah diperiksa
    formPesan.reset();
});
