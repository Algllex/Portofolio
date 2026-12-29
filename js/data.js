// Ganti isi file ini dengan datamu (untuk index.html)
const data = {
  nama: "Ahmad Algifari",
  headline: "Mahasiswa Teknik informatika, Universitas Paramadina",
  posisi: "Junior IoT & Systems Developer",
  bio: "I am an Informatics Engineering student at Universitas Paramadina with a strong interest in Information Technology (IT) and Video Editing. I am passionate about system development, Internet of Things (IoT), web applications, and database management, with hands-on experience in projects using ESP32, RFID, PHP, and MySQL. I also enjoy video editing, visual storytelling, and creating engaging digital content. Currently, I am continuously developing my technical and creative skills through hands-on projects and exploring new technologies.",
  pendidikan: "Universitas Paramadina, Teknik Informatika, 2024 – sekarang",
  kompetensi: "[IoT Absensi], [IoT Robot Development], [Video Editing Capcut & After Effect]",
  karier: "Saya ingin berkarier di bidang Information Technology (IT), khususnya pengembangan aplikasi web, sistem berbasis IoT, serta pengembangan konten kreatif melalui video editing.",
  email: "algifari141004@gmail.com",
  linkedin: "https://www.linkedin.com/in/ahmad-algifari2004",
  disclosure: "AI (Claude) membantu membuat desain dan kode awal website ini. Isi, kurasi karya, verifikasi, dan finalisasi dilakukan oleh saya."
};

// ===== Daftar proyek: lengkapi bagian yang masih di dalam [ ] =====
const isian = {
  Deskripsi: "[Deskripsi proyek]",
  Role: "[Peran dan kontribusimu]",
  Process: "[Tahapan pengerjaan]",
  Rationale: "[Alasan memilih solusi ini]",
  Outcome: "[Hasil atau pelajaran]"
};

const proyek = [
  {
    ...isian,
    Deskripsi: "Membangun sistem absensi otomatis berbasis IoT dengan memanfaatkan ESP32 dan RFID RC522 yang terhubung ke website serta database MySQL. Sistem ini bekerja dengan membaca kartu RFID untuk mencatat kehadiran, kemudian menyimpan dan menampilkan informasi absensi melalui dashboard website secara langsung.",
    media: [
      {
        foto: "img/project/proyek1-1.jpg",
        judul: "Proses Pemasangan LED pada Mikrokontroler ESP32",
        teks: "Proses pemasangan dan konfigurasi LED pada mikrokontroler ESP32 sebagai komponen output, serta pengujian untuk memastikan LED dapat menyala dan mati sesuai program yang dibuat."
      },
      {
        foto: "img/project/proyek1-2.jpg",
        judul: "Integrasi LED, Buzzer, dan RFID pada ESP32",
        teks: "Menggabungkan dan mengintegrasikan komponen LED, buzzer, dan modul RFID dengan ESP32. Melakukan konfigurasi serta pengujian agar setiap komponen dapat bekerja secara terpadu sesuai program yang dibuat."
      },
      {
        foto: "img/project/proyek1-3.jpg",
        judul: "Pengujian Website Sistem Absensi Berbasis RFID",
        teks: "Melakukan pengujian website yang dikembangkan menggunakan Visual Studio Code untuk memastikan fitur, tampilan, dan fungsi sistem berjalan dengan baik, termasuk proses pencatatan serta pemantauan data absensi."
      }
    ],
    judul: "IoT Absensi",
    tanggal: "Apr 2026 – Jun 2026",
    deskripsi: "Membangun sistem absensi otomatis berbasis IoT dengan ESP32 dan RFID.",
    gambar: ["img/project/proyek1-1.jpg", "img/project/proyek1-2.jpg", "img/project/proyek1-3.jpg"]
  },
  {
    ...isian,
    Deskripsi: "Mengembangkan prototipe robot IoT menggunakan ESP32-C3, ESP32-CAM, dan servo motor yang dapat dikendalikan melalui smartphone lewat koneksi Wi-Fi.",
    media: [
      {
        foto: "img/project/proyek2-2.jpg",
        judul: "Persiapan dan Perakitan Komponen Robot",
        teks: "Menyiapkan komponen elektronik dan mekanik, seperti ESP32, servo motor, roda, serta kabel untuk membangun prototipe robot IoT."
      },
      {
        foto: "img/project/proyek2-1.jpg",
        judul: "Integrasi Hardware dan Sistem Kendali",
        teks: "Mengintegrasikan ESP32-C3, ESP32-CAM, dan servo motor serta mengembangkan kendali robot melalui smartphone menggunakan koneksi Wi-Fi."
      },
      {
        foto: "img/project/proyek2-3.jpg",
        judul: "Programming dan Testing Robot IoT",
        teks: "Melakukan pemrograman dan pengujian sistem robot menggunakan Visual Studio Code serta memastikan komunikasi antara perangkat keras dan sistem kendali berjalan dengan baik."
      }
    ],
    judul: "IoT Robot Development",
    tanggal: "",
    deskripsi: "Mengembangkan prototipe robot IoT menggunakan ESP32-C3, ESP32-CAM, dan servo motor.",
    gambar: ["img/project/proyek2-1.jpg", "img/project/proyek2-2.jpg", "img/project/proyek2-3.jpg"]
  },
  {
    ...isian,
    Deskripsi: "Membuat video informasi dengan narasi serta video sinematik menggunakan CapCut dan Adobe After Effects.",
    media: [
      {
        foto: "img/project/proyek3-1.jpg",
        judul: "Pembuatan Video Informasi dengan Narasi",
        teks: "Mengembangkan konten video edukatif dan informatif melalui penyusunan materi, pengisian suara narasi, serta pengolahan elemen visual dan audio untuk menyampaikan informasi secara menarik dan komunikatif."
      },
      {
        foto: "img/project/proyek3-2.jpg",
        judul: "Cinematic Video Editing dengan Adobe After Effects",
        teks: "Mengedit video sinematik menggunakan Aplikasi editing Adobe After Effects, dengan memanfaatkan teknik visual effects, transisi, pengaturan warna, dan audio untuk menampilkan video yang  menarik."
      }
    ],
    judul: "Video Editing Menggunakan CapCut dan After Effect",
    tanggal: "",
    deskripsi: "Melakukan proses editing video menggunakan CapCut dan Adobe After Effects.",
    gambar: ["img/project/proyek3-1.jpg", "img/project/proyek3-2.jpg"]
  }
];
