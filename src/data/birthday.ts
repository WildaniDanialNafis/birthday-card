export const birthday = {
  name: "Mas Yusfi",
  fullName: "Wildani Yusfi Azizi",
  birthday: "2026-12-01T00:00:00+07:00",
  birthdayLabel: "DESEMBER 2026",
  age: 28,
  sender: "Nafis",
  petName: "Untuk Mas",
  message: [
    "Mas, selamat ya atas pernikahannya. Semoga rumah tangga Mas dan Mbak selalu adem, rezekinya lancar, dan Mas selalu sehat. Semoga makin sabar jadi suami, ya, hehe.",
    "Makasih sudah jadi mas yang selalu ada buat saya. Saya sayang Mas. Barakallah fi umrik, Mas. Semoga panjang umur dan sehat selalu.",
  ],
  photos: [] as { src: string; alt: string; caption?: string }[],
  wishes: [
    {
      title: "Sehat terus, Mas",
      text: "Semoga Mas selalu sehat dan tidak terlalu capek, ya.",
    },
    {
      title: "Rumah tangga adem",
      text: "Semoga pernikahan lu langgeng, sakinah, mawaddah, warahmah. Aamiin.",
    },
    {
      title: "Rezeki lancar",
      text: "Semoga pekerjaan dan usaha Mas makin lancar dan berkah.",
    },
    {
      title: "Untuk Mbak",
      text: "Semoga Mas dan Mbak selalu rukun, saling sayang, dan saling sabar.",
    },
  ],
  closing:
    "Selamat ulang tahun, Mas. Terima kasih sudah jadi mas yang saya kenal. Saya bangga sama Mas.",
  music: {
    title: "Lagu untuk Mas",
    artist: "dari Nafis",
    youtubeEmbed:
      "https://www.youtube-nocookie.com/embed/IzvZ0gOXiNA?rel=0&modestbranding=1",
    youtubeUrl: "https://www.youtube.com/watch?v=IzvZ0gOXiNA",
    spotifyUrl: "https://open.spotify.com/search/Lagu%20untuk%20Mas",
  },
  copy: {
    metadata: {
      title: "Selamat Ulang Tahun, Mas Yusfi",
      description: "Semangat terus, Mas. Ada surat kecil dari Nafis.",
    },
    opening: {
      ariaLabel: "Hadiah ulang tahun untuk Mas Yusfi",
      eyebrow: "DESEMBER 2026",
      greeting: "Halo,",
      title: ["Ada hadiah", "untuk Mas."],
      text: "Saya ada titip sesuatu untuk Mas. Silakan dibuka.",
      button: "Buka",
      signature: "Nafis",
    },
    header: {
      brand: "buat",
      ariaLabel: "Kembali ke bagian awal",
      date: "DESEMBER 2026",
    },
    hero: {
      eyebrow: "DESEMBER 2026",
      headingLead: "Selamat",
      headingSuffix: "ulang tahun,",
      description:
        "Saya buatkan halaman kecil ini untuk Mas. Ada surat, doa, dan satu lagu. Silakan dibaca sampai selesai.",
      button: "Baca suratnya",
      ageLabel: "tahun",
      script: "Dari adik",
      scroll: "lanjut ke bawah",
    },
    message: {
      eyebrow: "SURAT DARI ADIK",
      heading: ["Untuk Mas Yusfi,", "dari saya."],
      date: "DESEMBER / 2026",
      recipient: "untuk Mas Yusfi",
      salutation: "Mas,",
      signatureLead: "salam dari adik,",
      signature: "Nafis",
    },
    wishes: {
      eyebrow: "DOA DARI ADIK",
      heading: ["Doa dari saya,", "untuk Mas."],
    },
    closing: {
      eyebrow: "DARI NAFIS",
      heading: ["Semangat terus,", "Mas."],
      button: "Tiup lilin",
      signatureLead: "Barakallah fi umrik, Mas.",
      signature: "Nafis",
      candleNote: "Semoga semua impian Mas tercapai. Aamiin.",
    },
    footer: {
      note: "dari Nafis untuk Mas Yusfi",
      date: "DESEMBER · 2026",
      backToTop: "kembali ke atas ↑",
      share: "Bagikan kartu",
      shareSuccess: "Terima kasih sudah membagikan kartu ini.",
      shareCopied: "Tautan kartu berhasil disalin.",
      shareUnavailable: "Fitur berbagi tidak tersedia di browser ini.",
      shareError: "Belum berhasil membagikan tautan kartu.",
    },
    music: {
      eyebrow: "LAGU UNTUK MAS",
      note: "Silakan didengarkan sambil membaca. Lagunya bisa dibuka di YouTube atau Spotify.",
      fallback: "Buka di Spotify",
      youtubeStartLink: "Buka di YouTube",
      playerTitle: "Lagu untuk Mas",
    },
  },
} as const;
