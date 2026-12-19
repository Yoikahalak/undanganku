/**
 * Konfigurasi Undangan Pernikahan Digital
 * Ubah data di bawah ini sesuai dengan detail acara Rifda & Haikal.
 */
const WEDDING_CONFIG = {
  // Nama Panggilan & Monogram
  couple: {
    brideShort: "Rifda",
    groomShort: "Haikal",
    monogramLeft: "R",
    monogramRight: "H",
    titleText: "RIFDA & HAIKAL",
  },

  // Tanggal Utama (untuk Cover, Monogram, dan Countdown)
  // Format ISO untuk countdown: YYYY-MM-DDTHH:MM:SS+07:00
  weddingDateISO: "2027-03-27T08:00:00+07:00",
  displayDateCover: "27.03.2027",
  displayDayMonogram: "SABTU",
  displayDateMonogram: "27.03.2027",

  // Detail Mempelai Wanita
  bride: {
    shortName: "Rifda",
    fullName: "RIFDA RAHMAWATI, S.Kom",
    childOrder: "Putri Pertama Dari",
    parents: "Bapak H. Ahmad Fauzi & Ibu Hj. Siti Aminah",
    instagram: "rifda.rahma",
    instagramUrl: "https://instagram.com/",
    photo: "assets/images/bride.jpg",
  },

  // Detail Mempelai Pria
  groom: {
    shortName: "Haikal",
    fullName: "MUHAMMAD HAIKAL PRATAMA, S.T",
    childOrder: "Putra Kedua Dari",
    parents: "Bapak Ir. Hendra Wijaya & Ibu Ratna Sari",
    instagram: "haikal.pratama",
    instagramUrl: "https://instagram.com/",
    photo: "assets/images/groom.jpg",
  },

  // Detail Acara
  events: {
    akad: {
      title: "AKAD NIKAH",
      day: "SABTU",
      dateNum: "27",
      monthYear: "MARET 2027",
      time: "08.00 - 10.00 WIB",
      venue: "Auditorium Masjid Agung",
      address: "Jalan Raya Bojongsari No. 5, Gunung Putri, Citeureup, Bogor, Jawa Barat",
      mapUrl: "https://maps.google.com/?q=Bogor+Jawa+Barat",
      photo: "assets/images/akad.jpg",
    },
    resepsi: {
      title: "RESEPSI PERNIKAHAN",
      day: "SABTU",
      dateNum: "27",
      monthYear: "MARET 2027",
      time: "11.00 - 14.00 WIB",
      venue: "Auditorium Masjid Agung",
      address: "Jalan Raya Bojongsari No. 5, Gunung Putri, Citeureup, Bogor, Jawa Barat",
      mapUrl: "https://maps.google.com/?q=Bogor+Jawa+Barat",
      photo: "assets/images/resepsi.jpg",
    },
  },

  // Foto Tambahan
  photos: {
    cover: "assets/images/cover-couple.jpg",
    loveStoryTop: "assets/images/story-top.jpg",
    closing: "assets/images/closing.jpg",
  },

  // Cerita Cinta (Love Story)
  loveStory: [
    {
      year: "2021",
      text: "Kami pertama kali bertemu satu sama lain di sebuah acara kegiatan kampus. Kami berkenalan karena menjadi perwakilan masing-masing divisi dalam kepanitiaan yang kami selenggarakan.",
    },
    {
      year: "2023",
      text: "Setelah lama tidak berjumpa, akhirnya kami dipertemukan kembali dalam sebuah proyek profesional. Kebetulan kami berada di bidang yang sama dan mulai berkomunikasi lebih dekat.",
    },
    {
      year: "2026",
      text: "Salah satu momen yang paling membahagiakan, Haikal datang melamar dengan langsung menyatakan niat baiknya kepada orang tua Rifda. Kami pun bersiap melangkah menuju lembaran baru.",
    },
  ],

  // Amplop Digital / Wedding Gift
  gifts: [
    {
      bank: "DANA",
      accountNumber: "082145783908",
      accountName: "Layna salsabila",
    },
    {
      bank: "Bank BSI",
      accountNumber: "7295518009",
      accountName: "Haikal Rzialdi",
    },
  ],

  // Musik Latar (opsional: letakkan file mp3 di assets/audio/music.mp3)
  musicUrl: "assets/audio/music.mp3",

  // Copyright Footer
  copyright: "Copyright 2026 - Rifda & Haikal",
};
