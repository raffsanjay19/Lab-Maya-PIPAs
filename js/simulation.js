/* ═══════════════════════════════════════════════════════════
   LAB MAYA — Simulation Data Module
   Contains all lab content, steps, inventory, and quiz data.
   ═══════════════════════════════════════════════════════════ */

const SimulationData = (() => {

  /* ═══════════════════════════════════════════════════════════
     BIODIESEL LAB
  ═══════════════════════════════════════════════════════════ */
  const biodiesel = {
    id: 'biodiesel',
    name: 'Pembuatan Biodiesel dari Minyak Jelantah',

    safetyBriefing: {
      ppeRequired: ['🥼 Jas Lab', '🥽 Kacamata', '🧤 Sarung Tangan', '👟 Sepatu Tertutup', '😷 Masker'],
      warnings: [
        'Metanol bersifat mudah terbakar dan beracun — hindari kontak kulit dan uap',
        'KOH bersifat sangat korosif — gunakan sarung tangan nitril',
        'Jangan melakukan percobaan nyata di rumah tanpa pengawasan guru',
        'Semua reaksi dalam simulasi ini bersifat VIRTUAL dan edukatif',
      ],
      rules: [
        'Gunakan lengkap APD sebelum memulai',
        'Tidak ada percobaan nyata — hanya simulasi konseptual',
        'Ikuti setiap instruksi tahap demi tahap',
        'Hubungi guru jika ada pertanyaan tentang prosedur nyata',
      ],
    },

    inventory: {
      alat: [
        { id: 'erlenmeyer', name: 'Labu Erlenmeyer', icon: '🫙', category: 'Alat Kaca', func: 'Wadah reaksi berbentuk kerucut untuk mencampur larutan.', usage: 'Isi hingga maksimum 2/3 kapasitas. Tutup dengan sumbat jika diperlukan.', hazard: null },
        { id: 'gelas_beker', name: 'Gelas Beker', icon: '🥃', category: 'Alat Kaca', func: 'Wadah serbaguna untuk memanaskan dan mencampur larutan.', usage: 'Jangan gunakan untuk pengukuran presisi. Gunakan di atas hot plate.', hazard: null },
        { id: 'corong_pisah', name: 'Corong Pisah', icon: '⏳', category: 'Alat Kaca', func: 'Memisahkan dua cairan yang tidak saling bercampur berdasarkan perbedaan densitas.', usage: 'Buka keran secara perlahan untuk mengeluarkan lapisan bawah.', hazard: 'Periksa karet stopcock sebelum digunakan untuk mencegah kebocoran.' },
        { id: 'hotplate', name: 'Hot Plate Stirrer', icon: '🔥', category: 'Alat Elektronik', func: 'Memanaskan dan mengaduk larutan secara bersamaan.', usage: 'Set suhu di bawah 65°C untuk proses transesterifikasi.', hazard: 'Permukaan panas! Gunakan tang klem untuk memindahkan wadah.' },
        { id: 'termometer', name: 'Termometer', icon: '🌡️', category: 'Alat Ukur', func: 'Mengukur suhu larutan selama reaksi berlangsung.', usage: 'Pastikan ujung termometer terendam larutan, tidak menyentuh dinding.', hazard: null },
        { id: 'timbangan', name: 'Neraca Analitik', icon: '⚖️', category: 'Alat Ukur', func: 'Mengukur massa bahan dengan presisi tinggi (0,0001 g).', usage: 'Tarakan (tare) sebelum menimbang. Jaga agar terlindung dari getaran.', hazard: null },
        { id: 'buret', name: 'Buret', icon: '🧫', category: 'Alat Kaca', func: 'Mengukur dan mengeluarkan volume larutan secara presisi.', usage: 'Isi hingga angka 0 mL di bagian atas. Baca skala dari bagian bawah meniskus.', hazard: null },
        { id: 'statif', name: 'Statif & Klem', icon: '🔧', category: 'Alat Penunjang', func: 'Menyangga peralatan kaca seperti buret dan kondenser.', usage: 'Kencangkan klem secara perlahan agar kaca tidak retak.', hazard: null },
      ],
      bahan: [
        { id: 'minyak_jelantah', name: 'Minyak Jelantah', icon: '🫙', category: 'Bahan Utama', func: 'Bahan baku utama biodiesel. Trigliserida dari minyak goreng bekas.', usage: 'Disaring terlebih dahulu dari kotoran dan air sebelum digunakan.', hazard: 'Minyak panas dapat menyebabkan luka bakar.' },
        { id: 'metanol', name: 'Metanol (CH₃OH)', icon: '🧴', category: 'Bahan Kimia', func: 'Alkohol rantai pendek sebagai reaktan transesterifikasi.', usage: 'Simpan dalam wadah tertutup, jauh dari sumber api.', hazard: '⚠️ BERACUN dan MUDAH TERBAKAR. Hanya digunakan dalam simulasi virtual. Jangan mencoba di rumah.' },
        { id: 'koh', name: 'KOH (Kalium Hidroksida)', icon: '⬜', category: 'Bahan Kimia', func: 'Katalis basa yang mengaktifkan reaksi transesterifikasi.', usage: 'Larutkan dalam metanol untuk membuat larutan metoksida.', hazard: '⚠️ SANGAT KOROSIF. Dapat menyebabkan luka bakar kimia parah. Virtual only.' },
        { id: 'air_sabun', name: 'Larutan Air Sabun', icon: '🫧', category: 'Bahan Pencuci', func: 'Mencuci biodiesel kasar untuk menghilangkan sisa katalis dan gliserol.', usage: 'Gunakan air hangat dengan sedikit sabun. Lakukan secara hati-hati.', hazard: null },
        { id: 'ffa_test', name: 'Reagen Uji FFA', icon: '🟡', category: 'Bahan Analitik', func: 'Larutan indikator untuk menguji kandungan Asam Lemak Bebas (FFA) pada minyak.', usage: 'Teteskan beberapa tetes ke sampel minyak.', hazard: null },
        { id: 'kertas_ph', name: 'Kertas pH / pH Meter', icon: '📏', category: 'Bahan Analitik', func: 'Mengukur tingkat keasaman (pH) larutan.', usage: 'Celupkan sebentar ke larutan dan bandingkan warna dengan skala referensi.', hazard: null },
      ],
    },

    steps: [
      {
        id: 1,
        title: 'Persiapan dan Uji Kualitas Minyak',
        badge: 'Tahap 1',
        desc: 'Sebelum proses produksi dimulai, kualitas minyak jelantah harus diperiksa. Kandungan Asam Lemak Bebas (FFA) yang tinggi dapat menghambat reaksi transesterifikasi.',
        tasks: [
          { id: 't1_1', text: 'Seret Neraca Analitik ke meja praktikum', itemRequired: 'timbangan' },
          { id: 't1_2', text: 'Seret Minyak Jelantah ke meja praktikum', itemRequired: 'minyak_jelantah' },
          { id: 't1_3', text: 'Seret Reagen Uji FFA ke meja praktikum', itemRequired: 'ffa_test' },
        ],
        science: {
          title: '📚 Konsep: Asam Lemak Bebas (FFA)',
          text: 'FFA (Free Fatty Acid) adalah asam lemak yang tidak terikat dalam molekul trigliserida. Minyak jelantah biasanya memiliki FFA lebih tinggi akibat proses pemanasan berulang. FFA di atas 1% perlu melalui tahap esterifikasi awal sebelum transesterifikasi untuk menghindari pembentukan sabun (saponifikasi) yang dapat merusak produk.',
        },
        requiredItems: ['timbangan', 'minyak_jelantah', 'ffa_test'],
        errorScenario: {
          wrongItem: 'metanol',
          errorTitle: 'Urutan Salah',
          errorMessage: 'Metanol belum boleh digunakan pada tahap ini!',
          reason: 'Metanol adalah reaktan yang digunakan pada tahap transesterifikasi (Tahap 3). Menggunakannya di awal tanpa katalis dan tanpa kondisi yang tepat tidak akan menghasilkan reaksi yang berguna.',
          solution: 'Lakukan pengujian kualitas minyak terlebih dahulu menggunakan Neraca Analitik, Minyak Jelantah, dan Reagen Uji FFA.',
        },
      },
      {
        id: 2,
        title: 'Penyaringan dan Pemanasan Minyak',
        badge: 'Tahap 2',
        desc: 'Minyak jelantah harus dibersihkan dari kotoran padat dan kadar air dikurangi. Pemanasan ringan membantu menguapkan air yang dapat mengganggu reaksi.',
        tasks: [
          { id: 't2_1', text: 'Seret Gelas Beker ke meja praktikum', itemRequired: 'gelas_beker' },
          { id: 't2_2', text: 'Seret Hot Plate Stirrer ke meja praktikum', itemRequired: 'hotplate' },
          { id: 't2_3', text: 'Seret Termometer ke meja praktikum', itemRequired: 'termometer' },
        ],
        science: {
          title: '📚 Konsep: Mengapa Air Harus Dihilangkan?',
          text: 'Air dalam minyak dapat menyebabkan hidrolisis selama reaksi transesterifikasi, yang akan menghasilkan sabun (saponifikasi) dan merusak kualitas biodiesel. Pemanasan pada suhu 110°C dalam simulasi ini digunakan untuk menguapkan air tanpa menyebabkan degradasi minyak.',
        },
        requiredItems: ['gelas_beker', 'hotplate', 'termometer'],
        errorScenario: {
          wrongItem: 'koh',
          errorTitle: 'Langkah Berbahaya Terdeteksi',
          errorMessage: 'KOH tidak boleh ditambahkan ke minyak yang belum dimurnikan!',
          reason: 'KOH yang bereaksi dengan air dalam minyak akan menghasilkan reaksi eksotermis yang berbahaya dan membentuk sabun alih-alih biodiesel.',
          solution: 'Bersihkan minyak dan kurangi kadar air terlebih dahulu dengan pemanasan terkontrol sebelum menambahkan katalis.',
        },
      },
      {
        id: 3,
        title: 'Persiapan Larutan Metoksida',
        badge: 'Tahap 3',
        desc: 'KOH dilarutkan dalam metanol untuk membentuk larutan kalium metoksida (CH₃OK), yaitu katalis aktif yang akan memulai reaksi transesterifikasi.',
        tasks: [
          { id: 't3_1', text: 'Seret Labu Erlenmeyer ke meja praktikum', itemRequired: 'erlenmeyer' },
          { id: 't3_2', text: 'Seret Metanol ke meja praktikum', itemRequired: 'metanol' },
          { id: 't3_3', text: 'Seret KOH ke meja praktikum', itemRequired: 'koh' },
        ],
        science: {
          title: '📚 Konsep: Kalium Metoksida sebagai Katalis',
          text: 'Reaksi: KOH + CH₃OH → CH₃OK + H₂O\n\nKalium metoksida (CH₃OK) adalah nukleofil kuat yang akan menyerang gugus karbonil pada trigliserida, memulai reaksi transesterifikasi. Konsentrasi KOH yang umum digunakan adalah 0,5–1% dari massa minyak. PENTING: Ini adalah simulasi konseptual. Reaksi nyata melibatkan bahan kimia berbahaya yang hanya boleh ditangani oleh tenaga ahli.',
        },
        requiredItems: ['erlenmeyer', 'metanol', 'koh'],
        errorScenario: {
          wrongItem: 'air_sabun',
          errorTitle: 'Urutan Salah',
          errorMessage: 'Air sabun digunakan untuk pencucian biodiesel, bukan persiapan katalis!',
          reason: 'Air akan bereaksi dengan KOH dan metanol menghasilkan panas dan produk yang tidak diinginkan. Larutan metoksida harus dibuat dalam kondisi anhidrat (bebas air).',
          solution: 'Gunakan Labu Erlenmeyer kering, tambahkan Metanol, lalu larutkan KOH dengan hati-hati.',
        },
      },
      {
        id: 4,
        title: 'Reaksi Transesterifikasi',
        badge: 'Tahap 4',
        desc: 'Larutan metoksida dicampurkan ke dalam minyak panas. Proses transesterifikasi berlangsung selama 60–90 menit pada suhu 55–65°C disertai pengadukan konstan.',
        tasks: [
          { id: 't4_1', text: 'Seret Labu Erlenmeyer (berisi metoksida) ke meja', itemRequired: 'erlenmeyer' },
          { id: 't4_2', text: 'Seret Hot Plate Stirrer ke meja', itemRequired: 'hotplate' },
          { id: 't4_3', text: 'Seret Termometer ke meja untuk memantau suhu', itemRequired: 'termometer' },
        ],
        science: {
          title: '📚 Konsep: Reaksi Transesterifikasi',
          text: 'Reaksi utama:\nTrigliserida + 3 CH₃OH → 3 FAME (Biodiesel) + Gliserol\n\nFAME = Fatty Acid Methyl Ester\nReaksi ini bersifat reversibel, sehingga penggunaan metanol berlebih (rasio 6:1 molar) diperlukan untuk mendorong kesetimbangan ke arah pembentukan produk. Suhu optimal: 55–65°C. Di atas 65°C metanol akan menguap.',
        },
        requiredItems: ['erlenmeyer', 'hotplate', 'termometer'],
        errorScenario: {
          wrongItem: 'ffa_test',
          errorTitle: 'Waktu Pengujian Tidak Tepat',
          errorMessage: 'Uji FFA dilakukan sebelum reaksi, bukan selama reaksi berlangsung!',
          reason: 'Reagen uji FFA dapat terkontaminasi dan memberikan hasil yang tidak akurat jika digunakan selama proses transesterifikasi aktif berlangsung.',
          solution: 'Biarkan reaksi berjalan hingga selesai, baru lakukan pengujian produk.',
        },
      },
      {
        id: 5,
        title: 'Pemisahan, Pencucian, dan Verifikasi Produk',
        badge: 'Tahap 5',
        desc: 'Campuran hasil reaksi didinginkan dan dimasukkan ke corong pisah. Dua lapisan terbentuk: biodiesel (atas) dan gliserol (bawah). Biodiesel kemudian dicuci untuk menghilangkan kontaminan.',
        tasks: [
          { id: 't5_1', text: 'Seret Corong Pisah ke meja praktikum', itemRequired: 'corong_pisah' },
          { id: 't5_2', text: 'Seret Larutan Air Sabun ke meja', itemRequired: 'air_sabun' },
          { id: 't5_3', text: 'Seret Kertas pH ke meja untuk verifikasi', itemRequired: 'kertas_ph' },
        ],
        science: {
          title: '📚 Konsep: Pemisahan Biodiesel–Gliserol',
          text: 'Biodiesel dan gliserol tidak saling bercampur karena perbedaan polaritas. Gliserol bersifat polar (densitas ~1,26 g/mL) dan turun ke lapisan bawah, sedangkan biodiesel kurang polar (densitas ~0,86 g/mL) berada di lapisan atas. Biodiesel hasil pencucian harus memiliki pH 7 (netral) sebelum dinyatakan bersih dari sisa KOH.',
        },
        requiredItems: ['corong_pisah', 'air_sabun', 'kertas_ph'],
        errorScenario: {
          wrongItem: 'metanol',
          errorTitle: 'Kesalahan Prosedur',
          errorMessage: 'Jangan tambahkan metanol ke biodiesel yang sudah terbentuk!',
          reason: 'Penambahan metanol ke tahap pencucian dapat melarutkan sebagian biodiesel ke dalam lapisan air dan mengurangi rendemen produk secara signifikan.',
          solution: 'Gunakan Corong Pisah untuk memisahkan lapisan, cuci dengan Air Sabun, dan verifikasi pH dengan Kertas pH.',
        },
      },
    ],

    quiz: [
      {
        q: 'Apa nama proses kimia utama dalam pembuatan biodiesel dari minyak jelantah?',
        options: ['Fermentasi', 'Transesterifikasi', 'Distilasi', 'Saponifikasi'],
        answer: 1,
        explanation: 'Transesterifikasi adalah reaksi antara trigliserida dan alkohol (metanol) dengan bantuan katalis basa menghasilkan FAME (biodiesel) dan gliserol.',
      },
      {
        q: 'Fungsi KOH dalam proses pembuatan biodiesel adalah sebagai…',
        options: ['Pelarut', 'Bahan baku utama', 'Katalis basa', 'Zat pewarna'],
        answer: 2,
        explanation: 'KOH bertindak sebagai katalis basa yang dilarutkan dalam metanol membentuk kalium metoksida, yang memulai dan mempercepat reaksi transesterifikasi.',
      },
      {
        q: 'Mengapa kandungan air dalam minyak jelantah harus diminimalkan sebelum proses transesterifikasi?',
        options: [
          'Agar minyak lebih mudah disaring',
          'Karena air dapat menyebabkan saponifikasi dan merusak biodiesel',
          'Supaya proses berlangsung lebih cepat',
          'Karena air berfungsi sebagai reaktan',
        ],
        answer: 1,
        explanation: 'Air dalam minyak bereaksi dengan katalis KOH dan menghasilkan sabun (saponifikasi), yang mengurangi rendemen biodiesel dan menyulitkan proses pemisahan.',
      },
      {
        q: 'Alat laboratorium mana yang digunakan untuk memisahkan biodiesel dari gliserol?',
        options: ['Labu Erlenmeyer', 'Buret', 'Corong Pisah', 'Gelas Beker'],
        answer: 2,
        explanation: 'Corong pisah digunakan karena biodiesel dan gliserol tidak saling bercampur dan memiliki densitas berbeda. Gliserol berada di lapisan bawah (lebih berat), biodiesel di atas.',
      },
      {
        q: 'Apa yang terjadi jika kadar FFA (Asam Lemak Bebas) dalam minyak jelantah terlalu tinggi?',
        options: [
          'Biodiesel yang dihasilkan lebih jernih',
          'Reaksi berlangsung lebih cepat',
          'Terjadi pembentukan sabun yang mengganggu hasil biodiesel',
          'Tidak berpengaruh pada proses',
        ],
        answer: 2,
        explanation: 'FFA tinggi (>1%) bereaksi dengan katalis basa membentuk sabun (saponifikasi), yang mengurangi rendemen biodiesel dan menyebabkan emulsi yang sulit dipisahkan.',
      },
      {
        q: 'Persamaan reaksi transesterifikasi yang benar adalah…',
        options: [
          'Trigliserida + H₂O → Asam lemak + Gliserol',
          'Trigliserida + 3CH₃OH → 3 FAME + Gliserol',
          'Metanol + KOH → CH₃OK + H₂O',
          'Asam lemak + KOH → Sabun + Air',
        ],
        answer: 1,
        explanation: 'Trigliserida bereaksi dengan 3 mol metanol menghasilkan 3 mol Fatty Acid Methyl Ester (FAME/biodiesel) dan 1 mol gliserol. Reaksi berlangsung dalam kondisi basa.',
      },
      {
        q: 'Suhu optimal untuk reaksi transesterifikasi menggunakan katalis KOH adalah…',
        options: ['25–35°C', '55–65°C', '80–90°C', '100–110°C'],
        answer: 1,
        explanation: 'Suhu 55–65°C cukup untuk mengaktifkan reaksi transesterifikasi. Di atas 65°C, metanol mulai menguap (titik didih 64,7°C) sehingga mengurangi konsentrasi reaktan.',
      },
      {
        q: 'Biodiesel hasil pencucian dinyatakan bersih jika memiliki pH…',
        options: ['pH 2–3', 'pH 4–6', 'pH 7 (netral)', 'pH 10–12'],
        answer: 2,
        explanation: 'pH netral (7) menandakan bahwa sisa KOH katalis telah hilang setelah pencucian. Biodiesel basa dapat merusak mesin kendaraan.',
      },
      {
        q: 'Biodiesel merupakan bahan bakar yang tergolong…',
        options: ['Energi fosil tidak terbarukan', 'Energi nuklir', 'Energi terbarukan berbasis hayati (biofuel)', 'Energi panas bumi'],
        answer: 2,
        explanation: 'Biodiesel dibuat dari minyak nabati atau hewani (bahan hayati), sehingga termasuk biofuel — energi terbarukan yang dapat mengurangi ketergantungan pada bahan bakar fosil.',
      },
      {
        q: 'Alat Pelindung Diri (APD) yang WAJIB dipakai saat praktikum kimia adalah…',
        options: [
          'Hanya sarung tangan saja',
          'Jas lab, kacamata pelindung, sarung tangan, dan sepatu tertutup',
          'Hanya kacamata pelindung',
          'APD tidak diperlukan jika bahan kimia sedikit',
        ],
        answer: 1,
        explanation: 'APD lengkap — jas lab, kacamata pelindung, sarung tangan nitril, dan sepatu tertutup — adalah standar minimum keselamatan kimia yang wajib digunakan tanpa pengecualian.',
      },
    ],
  };

  /* ═══════════════════════════════════════════════════════════
     TITRASI LAB (abbreviated)
  ═══════════════════════════════════════════════════════════ */
  const titrasi = {
    id: 'titrasi',
    name: 'Titrasi Asam Basa',

    safetyBriefing: {
      ppeRequired: ['🥼 Jas Lab', '🥽 Kacamata', '🧤 Sarung Tangan', '👟 Sepatu Tertutup'],
      warnings: ['Larutan asam kuat dan basa kuat bersifat korosif', 'Hindari kontak langsung dengan kulit dan mata'],
      rules: ['Gunakan lengkap APD sebelum memulai', 'Ikuti setiap instruksi tahap demi tahap'],
    },

    inventory: {
      alat: [
        { id: 'buret', name: 'Buret', icon: '🧫', category: 'Alat Kaca', func: 'Mengukur dan mengeluarkan volume larutan titer secara presisi.', usage: 'Isi larutan titer hingga angka 0 mL.', hazard: null },
        { id: 'statif', name: 'Statif & Klem', icon: '🔧', category: 'Alat Penunjang', func: 'Menopang buret pada posisi vertikal.', usage: 'Kencangkan klem agar buret tidak bergerak.', hazard: null },
        { id: 'labu_titrasi', name: 'Labu Erlenmeyer', icon: '🫙', category: 'Alat Kaca', func: 'Wadah larutan analit selama titrasi berlangsung.', usage: 'Putar secara melingkar saat meneteskan titer.', hazard: null },
        { id: 'pipet_ukur', name: 'Pipet Ukur', icon: '💉', category: 'Alat Kaca', func: 'Memindahkan volume larutan secara tepat.', usage: 'Gunakan bulb pipet, jangan hisap dengan mulut.', hazard: 'Jangan pernah menghisap larutan kimia dengan mulut!' },
        { id: 'statif_titrasi', name: 'Statif Titrasi', icon: '🗜️', category: 'Alat Penunjang', func: 'Penyangga buret selama titrasi.', usage: 'Pastikan terpasang kokoh di permukaan datar.', hazard: null },
        { id: 'gelas_beker', name: 'Gelas Beker', icon: '🥃', category: 'Alat Kaca', func: 'Wadah larutan standar.', usage: 'Digunakan untuk menyiapkan larutan sebelum dimasukkan ke buret.', hazard: null },
      ],
      bahan: [
        { id: 'naoh', name: 'Larutan NaOH 0,1 M', icon: '🟤', category: 'Larutan Basa', func: 'Larutan standar basa untuk titrasi asam.', usage: 'Masukkan ke dalam buret dengan corong.', hazard: 'Korosif — hindari kontak dengan kulit dan mata.' },
        { id: 'hcl', name: 'Larutan HCl', icon: '🟡', category: 'Larutan Asam', func: 'Larutan analit (asam) yang akan ditentukan konsentrasinya.', usage: 'Pipet ke dalam labu Erlenmeyer dengan volume tepat.', hazard: 'Asam kuat — bekerja di lemari asam.' },
        { id: 'indikator_pp', name: 'Indikator Fenolftalein', icon: '🩷', category: 'Indikator', func: 'Menunjukkan titik akhir titrasi dengan perubahan warna.', usage: 'Teteskan 2–3 tetes ke larutan dalam labu titrasi.', hazard: null },
        { id: 'air_suling', name: 'Aquades', icon: '💧', category: 'Pelarut', func: 'Air murni bebas ion untuk pengenceran dan pembilasan.', usage: 'Bilas peralatan kaca sebelum dan sesudah digunakan.', hazard: null },
      ],
    },

    steps: [
      {
        id: 1, title: 'Persiapan Alat Titrasi', badge: 'Tahap 1',
        desc: 'Siapkan seluruh peralatan titrasi: statif, buret, labu Erlenmeyer, dan pipet ukur. Periksa kebersihan setiap alat.',
        tasks: [
          { id: 't1_1', text: 'Seret Statif & Klem ke meja', itemRequired: 'statif' },
          { id: 't1_2', text: 'Seret Buret ke meja', itemRequired: 'buret' },
          { id: 't1_3', text: 'Seret Labu Erlenmeyer ke meja', itemRequired: 'labu_titrasi' },
        ],
        science: { title: '📚 Konsep: Titrasi Asam Basa', text: 'Titrasi adalah metode analisis volumetrik untuk menentukan konsentrasi larutan (analit) menggunakan larutan standar (titer) yang sudah diketahui konsentrasinya. Reaksi: NaOH + HCl → NaCl + H₂O' },
        requiredItems: ['statif', 'buret', 'labu_titrasi'],
        errorScenario: { wrongItem: 'naoh', errorTitle: 'Alat Belum Siap', errorMessage: 'Siapkan alat terlebih dahulu sebelum menuang larutan!', reason: 'Menuang larutan ke buret sebelum statif terpasang dapat menyebabkan buret jatuh dan larutan korosif tumpah.', solution: 'Pasang statif dan klem dulu, lalu pasang buret sebelum mengisi larutan.' },
      },
      {
        id: 2, title: 'Pengisian Buret dan Persiapan Analit', badge: 'Tahap 2',
        desc: 'Isi buret dengan larutan NaOH standar hingga angka 0. Pipet larutan HCl ke dalam labu Erlenmeyer dan tambahkan indikator.',
        tasks: [
          { id: 't2_1', text: 'Seret NaOH 0,1 M ke meja', itemRequired: 'naoh' },
          { id: 't2_2', text: 'Seret Larutan HCl ke meja', itemRequired: 'hcl' },
          { id: 't2_3', text: 'Seret Indikator Fenolftalein ke meja', itemRequired: 'indikator_pp' },
        ],
        science: { title: '📚 Konsep: Indikator Fenolftalein', text: 'Fenolftalein tidak berwarna pada kondisi asam/netral (pH < 8,2) dan berwarna merah muda/ungu pada kondisi basa (pH > 8,2). Perubahan warna yang terjadi menandakan titik ekuivalen tercapai.' },
        requiredItems: ['naoh', 'hcl', 'indikator_pp'],
        errorScenario: { wrongItem: 'air_suling', errorTitle: 'Pengenceran Tidak Perlu', errorMessage: 'Jangan encerkan larutan sebelum titrasi dimulai tanpa kalkulasi!', reason: 'Mengencerkan larutan analit tanpa mengetahui faktor pengenceran akan membuat perhitungan konsentrasi tidak akurat.', solution: 'Pipet larutan HCl langsung ke labu Erlenmeyer, tambahkan indikator, lalu mulai titrasi.' },
      },
      {
        id: 3, title: 'Proses Titrasi', badge: 'Tahap 3',
        desc: 'Buka keran buret perlahan. Tambahkan larutan NaOH tetes demi tetes sambil memutar labu Erlenmeyer. Hentikan saat terjadi perubahan warna permanen.',
        tasks: [
          { id: 't3_1', text: 'Seret Buret ke posisi titrasi', itemRequired: 'buret' },
          { id: 't3_2', text: 'Seret Labu Erlenmeyer ke bawah buret', itemRequired: 'labu_titrasi' },
          { id: 't3_3', text: 'Seret Pipet Ukur ke meja', itemRequired: 'pipet_ukur' },
        ],
        science: { title: '📚 Konsep: Titik Ekuivalen vs Titik Akhir', text: 'Titik ekuivalen adalah saat mol asam = mol basa secara stoikiometri. Titik akhir titrasi adalah saat indikator berubah warna. Keduanya seharusnya hampir sama jika indikator yang tepat dipilih.' },
        requiredItems: ['buret', 'labu_titrasi', 'pipet_ukur'],
        errorScenario: { wrongItem: 'naoh', errorTitle: 'Jangan Menuang Langsung', errorMessage: 'NaOH harus ditambahkan melalui buret, bukan dituang langsung!', reason: 'Menuang langsung tanpa kontrol volume menyebabkan over-titrasi (melebihi titik ekuivalen) dan hasil perhitungan tidak akurat.', solution: 'Gunakan buret yang sudah terisi NaOH untuk menambahkan titer tetes per tetes.' },
      },
      {
        id: 4, title: 'Pembacaan Hasil dan Perhitungan', badge: 'Tahap 4',
        desc: 'Catat volume NaOH yang terpakai. Hitung konsentrasi HCl menggunakan rumus: C₁V₁ = C₂V₂.',
        tasks: [
          { id: 't4_1', text: 'Seret Gelas Beker ke meja untuk mencatat', itemRequired: 'gelas_beker' },
          { id: 't4_2', text: 'Seret Aquades ke meja untuk pembilasan', itemRequired: 'air_suling' },
          { id: 't4_3', text: 'Seret Buret ke meja untuk pembacaan akhir', itemRequired: 'buret' },
        ],
        science: { title: '📚 Rumus Titrasi', text: 'C₁ × V₁ = C₂ × V₂\nDi mana: C₁ = konsentrasi NaOH (diketahui), V₁ = volume NaOH terpakai (dari buret), C₂ = konsentrasi HCl (dicari), V₂ = volume HCl yang dititrasi.\nContoh: 0,1 M × 25 mL = C₂ × 20 mL → C₂ = 0,125 M' },
        requiredItems: ['gelas_beker', 'air_suling', 'buret'],
        errorScenario: { wrongItem: 'hcl', errorTitle: 'Hati-hati', errorMessage: 'Jangan tambahkan lebih banyak HCl setelah titik akhir tercapai!', reason: 'Menambahkan analit setelah titik akhir titrasi akan membatalkan hasil percobaan dan memerlukan pengulangan dari awal.', solution: 'Catat volume NaOH yang terpakai, lalu gunakan rumus C₁V₁ = C₂V₂ untuk menghitung konsentrasi HCl.' },
      },
    ],

    quiz: [
      { q: 'Apa yang dimaksud dengan titrasi asam basa?', options: ['Pemanasan larutan asam', 'Metode penentuan konsentrasi larutan menggunakan larutan standar', 'Pemisahan larutan dengan corong pisah', 'Pengukuran pH dengan pH meter'], answer: 1, explanation: 'Titrasi asam basa adalah teknik analisis volumetrik untuk menentukan konsentrasi larutan (analit) menggunakan larutan standar (titer) yang diketahui konsentrasinya.' },
      { q: 'Indikator fenolftalein berwarna merah muda pada kondisi…', options: ['Asam kuat', 'Netral', 'Basa (pH > 8,2)', 'Semua kondisi'], answer: 2, explanation: 'Fenolftalein tidak berwarna pada pH < 8,2 dan berwarna merah muda pada pH > 8,2 (kondisi basa), sehingga cocok untuk titrasi asam kuat dengan basa kuat.' },
      { q: 'Jika 25 mL NaOH 0,1 M dibutuhkan untuk mentitrasi 20 mL HCl, berapa konsentrasi HCl?', options: ['0,08 M', '0,10 M', '0,125 M', '0,25 M'], answer: 2, explanation: 'C₁V₁ = C₂V₂ → 0,1 × 25 = C₂ × 20 → C₂ = 2,5/20 = 0,125 M' },
      { q: 'Fungsi utama buret dalam titrasi adalah…', options: ['Memanaskan larutan', 'Mengukur dan mengeluarkan volume larutan titer secara presisi', 'Mereaksikan asam dan basa', 'Menyaring endapan'], answer: 1, explanation: 'Buret adalah alat volumetrik yang dapat mengeluarkan larutan dalam volume kecil yang dapat diukur dengan ketelitian ±0,05 mL.' },
      { q: 'Reaksi penetralan antara NaOH dan HCl menghasilkan…', options: ['Gas hidrogen', 'Air dan garam (NaCl)', 'Asam klorida', 'Natrium oksida'], answer: 1, explanation: 'NaOH + HCl → NaCl + H₂O. Reaksi asam kuat dengan basa kuat menghasilkan garam netral (NaCl) dan air.' },
      { q: 'Alat yang digunakan untuk memindahkan volume larutan secara tepat ke labu Erlenmeyer adalah…', options: ['Termometer', 'Buret', 'Pipet ukur', 'Gelas beker'], answer: 2, explanation: 'Pipet ukur atau pipet gondok (volumetrik) digunakan untuk memindahkan volume larutan yang tepat dan tertentu.' },
      { q: 'Apa yang terjadi jika kita menambahkan terlalu banyak larutan titer melewati titik ekuivalen?', options: ['Reaksi berjalan lebih sempurna', 'Terjadi over-titrasi yang membuat hasil kurang akurat', 'Indikator berubah kembali ke warna semula', 'Tidak ada pengaruh'], answer: 1, explanation: 'Over-titrasi (kelebihan titer) menyebabkan hasil perhitungan konsentrasi analit tidak akurat dan percobaan perlu diulang.' },
      { q: 'Mengapa buret tidak boleh dihisap dengan mulut?', options: ['Agar larutan tidak menjadi kotor', 'Karena larutan kimia dapat beracun/korosif dan berbahaya bagi kesehatan', 'Supaya pengukuran lebih akurat', 'Karena tidak sopan'], answer: 1, explanation: 'Larutan dalam buret dapat berupa asam kuat, basa kuat, atau bahan beracun. Menghisap dengan mulut sangat berbahaya dan merupakan pelanggaran keselamatan laboratorium.' },
      { q: 'Skala buret dibaca dari…', options: ['Bagian atas meniskus', 'Bagian bawah meniskus', 'Tepi kanan buret', 'Tidak ada standar baku'], answer: 1, explanation: 'Volume larutan dalam buret dibaca dari bagian bawah meniskus (untuk larutan bening seperti NaOH dan HCl), dengan mata sejajar skala.' },
      { q: 'APD apa yang wajib digunakan saat titrasi dengan asam/basa kuat?', options: ['Hanya kacamata', 'Jas lab saja', 'Jas lab, kacamata pelindung, dan sarung tangan', 'Tidak perlu APD untuk konsentrasi rendah'], answer: 2, explanation: 'Asam dan basa kuat bersifat korosif bahkan pada konsentrasi rendah. Jas lab, kacamata pelindung, dan sarung tangan nitril adalah APD minimum yang wajib digunakan.' },
    ],
  };

  /* ═══════════════════════════════════════════════════════════
     DESTILASI LAB (abbreviated)
  ═══════════════════════════════════════════════════════════ */
  const destilasi = {
    id: 'destilasi',
    name: 'Distilasi Sederhana',

    safetyBriefing: {
      ppeRequired: ['🥼 Jas Lab', '🥽 Kacamata', '🧤 Sarung Tangan', '👟 Sepatu Tertutup'],
      warnings: ['Gunakan batu didih untuk mencegah bumping (ledakan mendadak)', 'Perangkat harus tersambung baik agar tidak bocor'],
      rules: ['Pastikan air pendingin mengalir sebelum memanaskan', 'Jangan menutup sistem destilasi serapat-rapatnya'],
    },

    inventory: {
      alat: [
        { id: 'labu_destilasi', name: 'Labu Destilasi', icon: '⚗️', category: 'Alat Kaca', func: 'Wadah campuran yang akan didestilasi.', usage: 'Isi hingga 1/2 kapasitas. Tambahkan batu didih.', hazard: 'Periksa leher labu, jangan ada retak.' },
        { id: 'kondenser', name: 'Kondenser Liebig', icon: '🌊', category: 'Alat Kaca', func: 'Mendinginkan uap hasil destilasi menjadi cairan kembali.', usage: 'Air pendingin harus mengalir dari bawah ke atas.', hazard: null },
        { id: 'hotplate', name: 'Hot Plate', icon: '🔥', category: 'Alat Elektronik', func: 'Memanaskan campuran secara terkontrol.', usage: 'Set suhu secara bertahap, jangan langsung tinggi.', hazard: 'Permukaan panas! Hati-hati.' },
        { id: 'termometer', name: 'Termometer', icon: '🌡️', category: 'Alat Ukur', func: 'Memantau suhu uap di leher labu destilasi.', usage: 'Posisikan ujung termometer di percabangan leher labu.', hazard: null },
        { id: 'labu_penampung', name: 'Labu Penampung', icon: '🫙', category: 'Alat Kaca', func: 'Menampung destilat (cairan hasil kondensasi).', usage: 'Ganti labu penampung sesuai fraksi suhu yang diinginkan.', hazard: null },
        { id: 'statif', name: 'Statif & Klem', icon: '🔧', category: 'Alat Penunjang', func: 'Menyangga rangkaian alat destilasi.', usage: 'Pastikan semua sambungan kondenser tertopang.', hazard: null },
      ],
      bahan: [
        { id: 'campuran_air_etanol', name: 'Campuran Air-Etanol', icon: '🫗', category: 'Sampel', func: 'Campuran yang akan dipisahkan berdasarkan perbedaan titik didih.', usage: 'Masukkan ke labu destilasi, tambahkan batu didih.', hazard: 'Etanol mudah terbakar.' },
        { id: 'batu_didih', name: 'Batu Didih', icon: '🪨', category: 'Bahan Pembantu', func: 'Mencegah terjadinya bumping (mendidih mendadak) selama pemanasan.', usage: 'Masukkan sebelum memanaskan, jangan saat larutan sudah panas.', hazard: 'JANGAN masukkan batu didih ke larutan panas — dapat menyebabkan ledakan mendadak!' },
        { id: 'air_pendingin', name: 'Air Pendingin', icon: '💧', category: 'Pendingin', func: 'Mengalir melalui kondenser untuk mendinginkan uap.', usage: 'Alirkan sebelum pemanasan dimulai, dari bawah ke atas.', hazard: null },
      ],
    },

    steps: [
      {
        id: 1, title: 'Perakitan Rangkaian Destilasi', badge: 'Tahap 1',
        desc: 'Rakit semua komponen: labu destilasi, kondenser, dan labu penampung. Pastikan semua sambungan kedap.',
        tasks: [
          { id: 't1_1', text: 'Seret Statif ke meja praktikum', itemRequired: 'statif' },
          { id: 't1_2', text: 'Seret Labu Destilasi ke meja', itemRequired: 'labu_destilasi' },
          { id: 't1_3', text: 'Seret Kondenser Liebig ke meja', itemRequired: 'kondenser' },
        ],
        science: { title: '📚 Konsep: Destilasi', text: 'Destilasi adalah metode pemisahan campuran berdasarkan perbedaan titik didih komponen-komponennya. Komponen yang lebih mudah menguap akan terdestilasi terlebih dahulu.' },
        requiredItems: ['statif', 'labu_destilasi', 'kondenser'],
        errorScenario: { wrongItem: 'hotplate', errorTitle: 'Jangan Panaskan Dulu!', errorMessage: 'Rangkai alat lengkap sebelum memanaskan!', reason: 'Memanaskan larutan sebelum kondenser terpasang akan membuat uap terlepas ke udara tanpa tertampung.', solution: 'Rakit seluruh rangkaian destilasi terlebih dahulu.' },
      },
      {
        id: 2, title: 'Pengisian Sampel dan Persiapan', badge: 'Tahap 2',
        desc: 'Masukkan campuran air-etanol ke labu destilasi. Tambahkan batu didih. Hubungkan air pendingin.',
        tasks: [
          { id: 't2_1', text: 'Seret Campuran Air-Etanol ke meja', itemRequired: 'campuran_air_etanol' },
          { id: 't2_2', text: 'Seret Batu Didih ke meja', itemRequired: 'batu_didih' },
          { id: 't2_3', text: 'Seret Air Pendingin ke meja', itemRequired: 'air_pendingin' },
        ],
        science: { title: '📚 Konsep: Titik Didih Campuran', text: 'Etanol murni mendidih pada 78,37°C, sedangkan air pada 100°C. Pada campuran azeotrop etanol-air (95:5), titik didih menjadi 78,1°C. Uap pertama yang keluar lebih kaya etanol.' },
        requiredItems: ['campuran_air_etanol', 'batu_didih', 'air_pendingin'],
        errorScenario: { wrongItem: 'hotplate', errorTitle: 'Batu Didih Belum Ditambahkan!', errorMessage: 'Tambahkan batu didih sebelum memanaskan!', reason: 'Tanpa batu didih, larutan dapat mengalami bumping — mendidih mendadak yang dapat memecahkan labu dan menyebabkan kecelakaan.', solution: 'Masukkan batu didih terlebih dahulu ke dalam labu destilasi sebelum memanaskan.' },
      },
      {
        id: 3, title: 'Proses Destilasi', badge: 'Tahap 3',
        desc: 'Nyalakan hot plate secara bertahap. Pantau suhu termometer. Kumpulkan destilat pada rentang suhu 78–82°C.',
        tasks: [
          { id: 't3_1', text: 'Seret Hot Plate ke meja', itemRequired: 'hotplate' },
          { id: 't3_2', text: 'Seret Termometer ke meja', itemRequired: 'termometer' },
          { id: 't3_3', text: 'Seret Labu Penampung ke meja', itemRequired: 'labu_penampung' },
        ],
        science: { title: '📚 Konsep: Fraksi Destilasi', text: 'Destilat dikumpulkan dalam rentang suhu tertentu. Fraksi 78–82°C mengandung etanol tinggi. Fraksi >90°C mengandung lebih banyak air. Termometer harus berada di percabangan leher labu untuk membaca suhu uap, bukan suhu cairan.' },
        requiredItems: ['hotplate', 'termometer', 'labu_penampung'],
        errorScenario: { wrongItem: 'batu_didih', errorTitle: 'Jangan Masukkan ke Larutan Panas!', errorMessage: 'Batu didih tidak boleh ditambahkan ke larutan yang sudah panas!', reason: 'Menambahkan batu didih ke larutan panas dapat memicu bumping mendadak yang sangat berbahaya.', solution: 'Batu didih harus dimasukkan sebelum pemanasan dimulai.' },
      },
      {
        id: 4, title: 'Analisis dan Kesimpulan', badge: 'Tahap 4',
        desc: 'Hentikan pemanasan. Catat volume destilat yang diperoleh. Bandingkan sifat destilat dengan sampel awal.',
        tasks: [
          { id: 't4_1', text: 'Seret Termometer ke meja untuk membaca suhu akhir', itemRequired: 'termometer' },
          { id: 't4_2', text: 'Seret Labu Penampung untuk mengamati hasil', itemRequired: 'labu_penampung' },
          { id: 't4_3', text: 'Seret Labu Destilasi untuk memeriksa residu', itemRequired: 'labu_destilasi' },
        ],
        science: { title: '📚 Konsep: Kemurnian Destilat', text: 'Kemurnian etanol hasil destilasi sederhana umumnya 78–85%. Untuk mencapai kemurnian lebih tinggi (>95%) diperlukan destilasi fraksionasi. Residu di labu destilasi mengandung air dan senyawa bertitik didih tinggi lainnya.' },
        requiredItems: ['termometer', 'labu_penampung', 'labu_destilasi'],
        errorScenario: { wrongItem: 'hotplate', errorTitle: 'Pemanasan Harus Dihentikan!', errorMessage: 'Hentikan pemanasan sebelum menganalisis destilat!', reason: 'Menganalisis destilat saat pemanasan masih berlangsung berbahaya dan hasilnya tidak dapat diandalkan karena fraksi terus berubah.', solution: 'Matikan hot plate, dinginkan sistem, baru lakukan analisis.' },
      },
    ],

    quiz: [
      { q: 'Destilasi adalah metode pemisahan campuran berdasarkan…', options: ['Perbedaan ukuran partikel', 'Perbedaan titik didih', 'Perbedaan kelarutan', 'Perbedaan warna'], answer: 1, explanation: 'Destilasi memanfaatkan perbedaan titik didih komponen campuran. Komponen dengan titik didih lebih rendah menguap terlebih dahulu.' },
      { q: 'Fungsi batu didih dalam destilasi adalah…', options: ['Mempercepat reaksi', 'Mencegah bumping (mendidih mendadak)', 'Meningkatkan suhu mendidih', 'Menyaring kotoran'], answer: 1, explanation: 'Batu didih menyediakan inti pembentukan gelembung uap yang stabil, mencegah superheating yang dapat menyebabkan bumping berbahaya.' },
      { q: 'Kapan air pendingin pada kondenser harus dialirkan?', options: ['Setelah larutan mulai mendidih', 'Sebelum pemanasan dimulai', 'Saat destilat mulai keluar', 'Sesudah destilasi selesai'], answer: 1, explanation: 'Air pendingin harus mengalir sebelum pemanasan untuk memastikan kondenser siap mendinginkan uap pertama yang terbentuk.' },
      { q: 'Titik didih etanol murni adalah…', options: ['100°C', '78,4°C', '64,7°C', '90°C'], answer: 1, explanation: 'Etanol (C₂H₅OH) mendidih pada 78,37°C, lebih rendah dari air (100°C), sehingga terdestilasi terlebih dahulu dari campuran air-etanol.' },
      { q: 'Termometer dalam destilasi sederhana sebaiknya diletakkan di…', options: ['Dalam larutan di labu destilasi', 'Percabangan leher labu (untuk membaca suhu uap)', 'Di dalam kondenser', 'Di labu penampung'], answer: 1, explanation: 'Termometer mengukur suhu uap yang masuk ke kondenser, bukan suhu cairan. Posisi yang tepat adalah di percabangan leher labu (sidearm).' },
      { q: 'Destilasi sederhana kurang efektif untuk memisahkan campuran yang memiliki…', options: ['Perbedaan titik didih besar (>25°C)', 'Perbedaan titik didih kecil (<25°C) atau azeotrop', 'Komponen yang berwarna', 'Komponen yang bersifat asam'], answer: 1, explanation: 'Destilasi sederhana efektif untuk perbedaan titik didih >25°C. Untuk campuran dengan titik didih berdekatan, diperlukan destilasi fraksionasi.' },
      { q: 'Apa yang terjadi jika batu didih ditambahkan ke larutan yang sudah mendidih?', options: ['Larutan menjadi lebih stabil', 'Dapat menyebabkan bumping berbahaya', 'Proses destilasi berjalan lebih cepat', 'Tidak ada efek'], answer: 1, explanation: 'Menambahkan batu didih ke larutan panas (superheated) dapat memicu pembentukan uap mendadak yang sangat besar (bumping), yang dapat memecahkan labu dan menyebabkan kecelakaan.' },
      { q: 'Destilat yang dikumpulkan pada suhu 78–82°C pada campuran air-etanol adalah…', options: ['Air murni', 'Campuran kaya etanol', 'Asam asetat', 'Air dan etanol sama rata'], answer: 1, explanation: 'Etanol mendidih pada 78,4°C, sehingga fraksi 78–82°C mengandung proporsi etanol yang lebih tinggi dari campuran asalnya.' },
      { q: 'Destilasi fraksionasi berbeda dari destilasi sederhana karena…', options: ['Menggunakan kondenser yang berbeda', 'Menggunakan kolom fraksionasi untuk memisahkan komponen dengan titik didih berdekatan', 'Tidak memerlukan pemanasan', 'Hanya untuk campuran cair-padat'], answer: 1, explanation: 'Kolom fraksionasi menyediakan permukaan kontak yang lebih luas antara uap dan cairan, memungkinkan kesetimbangan cair-uap berulang sehingga pemisahan lebih sempurna.' },
      { q: 'APD utama yang wajib dipakai saat destilasi etanol adalah…', options: ['Hanya sarung tangan', 'Jas lab, kacamata, sarung tangan — etanol mudah terbakar!', 'Tidak perlu APD', 'Hanya masker'], answer: 1, explanation: 'Etanol mudah terbakar (flash point 13°C). Jas lab, kacamata, dan sarung tangan adalah APD minimum. Pastikan tidak ada sumber api terbuka di sekitar area destilasi.' },
    ],
  };

  /* ═══════════════════════════════════════════════════════════
     ELEKTROLISIS LAB (abbreviated)
  ═══════════════════════════════════════════════════════════ */
  const elektrolisis = {
    id: 'elektrolisis',
    name: 'Elektrolisis Larutan',

    safetyBriefing: {
      ppeRequired: ['🥼 Jas Lab', '🥽 Kacamata', '🧤 Sarung Tangan', '👟 Sepatu Tertutup'],
      warnings: ['Jangan menyentuh elektroda yang terhubung arus listrik', 'Hati-hati dengan larutan elektrolit yang korosif', 'Gas yang dihasilkan dapat mudah terbakar (H₂) atau beracun (Cl₂)'],
      rules: ['Pastikan tegangan sesuai spesifikasi', 'Matikan arus sebelum mengganti larutan'],
    },

    inventory: {
      alat: [
        { id: 'sel_elektrolisis', name: 'Sel Elektrolisis', icon: '🔋', category: 'Alat Utama', func: 'Wadah larutan elektrolit dengan dua elektroda yang terhubung ke sumber arus.', usage: 'Pastikan elektroda terendam penuh dalam larutan.', hazard: 'Jangan sentuh elektroda saat arus mengalir!' },
        { id: 'elektroda_grafit', name: 'Elektroda Grafit', icon: '⬛', category: 'Elektroda', func: 'Elektroda inert yang tidak ikut bereaksi, hanya menyalurkan arus.', usage: 'Pasang sebagai anoda (+) dan katoda (-).', hazard: null },
        { id: 'catu_daya', name: 'Catu Daya (Power Supply)', icon: '🔌', category: 'Alat Elektronik', func: 'Sumber arus listrik searah (DC) yang dapat diatur tegangannya.', usage: 'Set tegangan 6–12 V. Hubungkan + ke anoda, - ke katoda.', hazard: 'Periksa kabel sebelum menghidupkan. Jangan hubungkan pendek!' },
        { id: 'multimeter', name: 'Multimeter', icon: '📟', category: 'Alat Ukur', func: 'Mengukur tegangan dan arus yang mengalir dalam sirkuit.', usage: 'Set ke mode DC Volt atau DC Ampere sesuai kebutuhan.', hazard: null },
        { id: 'tabung_gas', name: 'Tabung Penampung Gas', icon: '🧪', category: 'Alat Kaca', func: 'Mengumpulkan gas yang dihasilkan di elektroda dengan metode perpindahan air.', usage: 'Balik tabung berisi air, posisikan di atas elektroda.', hazard: null },
        { id: 'stopwatch', name: 'Stopwatch', icon: '⏱️', category: 'Alat Ukur', func: 'Mengukur waktu elektrolisis untuk perhitungan Hukum Faraday.', usage: 'Mulai saat arus dinyalakan, hentikan saat arus dimatikan.', hazard: null },
      ],
      bahan: [
        { id: 'larutan_nacl', name: 'Larutan NaCl (aq)', icon: '🧂', category: 'Larutan Elektrolit', func: 'Elektrolit yang mengion menjadi Na⁺ dan Cl⁻ dalam air.', usage: 'Gunakan konsentrasi 1–2 M untuk elektrolisis yang efisien.', hazard: 'Gas Cl₂ beracun dapat dihasilkan di anoda — simulasi virtual saja!' },
        { id: 'larutan_cuso4', name: 'Larutan CuSO₄ (aq)', icon: '🔵', category: 'Larutan Elektrolit', func: 'Elektrolit yang memberikan ion Cu²⁺ untuk elektroplating tembaga.', usage: 'Gunakan konsentrasi 0,5–1 M.', hazard: 'Hindari kontak kulit.' },
        { id: 'larutan_h2so4', name: 'Larutan H₂SO₄ Encer', icon: '🟡', category: 'Larutan Elektrolit', func: 'Elektrolit kuat untuk elektrolisis air menghasilkan H₂ dan O₂.', usage: 'Gunakan konsentrasi <0,5 M (encer).', hazard: '⚠️ KOROSIF. Tambahkan asam ke air, bukan sebaliknya. Virtual only.' },
        { id: 'kertas_lakmus', name: 'Kertas Lakmus', icon: '📄', category: 'Indikator', func: 'Mendeteksi sifat asam/basa produk elektrolisis.', usage: 'Celupkan ke larutan di sekitar katoda dan anoda.', hazard: null },
      ],
    },

    steps: [
      {
        id: 1, title: 'Perakitan Sel Elektrolisis', badge: 'Tahap 1',
        desc: 'Rakit sel elektrolisis: pasang elektroda grafit pada sel, hubungkan ke catu daya (anoda = +, katoda = -).',
        tasks: [
          { id: 't1_1', text: 'Seret Sel Elektrolisis ke meja', itemRequired: 'sel_elektrolisis' },
          { id: 't1_2', text: 'Seret Elektroda Grafit ke meja', itemRequired: 'elektroda_grafit' },
          { id: 't1_3', text: 'Seret Catu Daya ke meja', itemRequired: 'catu_daya' },
        ],
        science: { title: '📚 Konsep: Sel Elektrolisis', text: 'Elektrolisis adalah proses penguraian senyawa oleh energi listrik. Anoda (+) adalah tempat oksidasi (pelepasan elektron), katoda (-) adalah tempat reduksi (penangkapan elektron).' },
        requiredItems: ['sel_elektrolisis', 'elektroda_grafit', 'catu_daya'],
        errorScenario: { wrongItem: 'catu_daya', errorTitle: 'Jangan Hidupkan Arus Dulu!', errorMessage: 'Pasang elektroda terlebih dahulu sebelum menghubungkan arus!', reason: 'Menghidupkan arus sebelum elektroda terpasang dengan benar dapat menyebabkan korsleting atau kerusakan alat.', solution: 'Pasang sel dan elektroda terlebih dahulu, baru hubungkan ke catu daya.' },
      },
      {
        id: 2, title: 'Pengisian Larutan Elektrolit', badge: 'Tahap 2',
        desc: 'Pilih larutan elektrolit sesuai tujuan percobaan. Tuangkan ke dalam sel hingga elektroda terendam.',
        tasks: [
          { id: 't2_1', text: 'Seret Larutan NaCl ke meja', itemRequired: 'larutan_nacl' },
          { id: 't2_2', text: 'Seret Tabung Penampung Gas ke meja', itemRequired: 'tabung_gas' },
          { id: 't2_3', text: 'Seret Kertas Lakmus ke meja', itemRequired: 'kertas_lakmus' },
        ],
        science: { title: '📚 Konsep: Ionisasi Elektrolit', text: 'NaCl → Na⁺ + Cl⁻. Ion-ion ini yang membawa arus listrik melalui larutan. Tanpa elektrolit, air murni tidak dapat menghantarkan listrik (sangat lemah). Konsentrasi elektrolit mempengaruhi daya hantar (konduktivitas) larutan.' },
        requiredItems: ['larutan_nacl', 'tabung_gas', 'kertas_lakmus'],
        errorScenario: { wrongItem: 'larutan_h2so4', errorTitle: 'Perhatian: Larutan Berbahaya', errorMessage: 'H₂SO₄ adalah asam pekat yang sangat korosif!', reason: 'H₂SO₄ pekat bereaksi eksotermis dengan air. Dalam simulasi ini, gunakan larutan encer (< 0,5 M) dan pastikan dalam konteks virtual.', solution: 'Gunakan larutan NaCl terlebih dahulu untuk memahami konsep dasar elektrolisis.' },
      },
      {
        id: 3, title: 'Proses Elektrolisis dan Pengamatan', badge: 'Tahap 3',
        desc: 'Hidupkan catu daya. Amati gelembung gas yang terbentuk di kedua elektroda. Catat pengamatan.',
        tasks: [
          { id: 't3_1', text: 'Seret Multimeter ke meja', itemRequired: 'multimeter' },
          { id: 't3_2', text: 'Seret Stopwatch ke meja', itemRequired: 'stopwatch' },
          { id: 't3_3', text: 'Seret Catu Daya ke meja untuk memantau', itemRequired: 'catu_daya' },
        ],
        science: { title: '📚 Konsep: Reaksi Elektroda NaCl', text: 'Katoda (-): 2H₂O + 2e⁻ → H₂ + 2OH⁻ (gas H₂ terbentuk)\nAnoda (+): 2Cl⁻ → Cl₂ + 2e⁻ (gas Cl₂ terbentuk dalam simulasi)\nH₂ tidak berwarna dan mudah terbakar. Cl₂ berwarna kuning-hijau dan sangat beracun. PENTING: Ini adalah simulasi virtual.' },
        requiredItems: ['multimeter', 'stopwatch', 'catu_daya'],
        errorScenario: { wrongItem: 'larutan_nacl', errorTitle: 'Jangan Ganti Larutan Saat Arus Menyala!', errorMessage: 'Matikan arus sebelum mengganti atau menambah larutan!', reason: 'Mengganti larutan saat arus mengalir dapat menyebabkan percikan listrik atau paparan bahan kimia berbahaya.', solution: 'Matikan catu daya, baru lakukan perubahan pada larutan atau elektroda.' },
      },
      {
        id: 4, title: 'Identifikasi Gas dan Hukum Faraday', badge: 'Tahap 4',
        desc: 'Identifikasi gas yang dihasilkan. Hitung massa/volume produk menggunakan Hukum Faraday.',
        tasks: [
          { id: 't4_1', text: 'Seret Tabung Penampung Gas ke meja', itemRequired: 'tabung_gas' },
          { id: 't4_2', text: 'Seret Kertas Lakmus ke meja', itemRequired: 'kertas_lakmus' },
          { id: 't4_3', text: 'Seret Stopwatch ke meja', itemRequired: 'stopwatch' },
        ],
        science: { title: '📚 Hukum Faraday', text: 'w = (M × I × t) / (n × F)\nw = massa produk (gram), M = massa molar, I = arus (Ampere), t = waktu (detik), n = jumlah elektron, F = Konstanta Faraday (96.485 C/mol)\nContoh: 1A selama 1 jam menghasilkan berapa gram Cu dari CuSO₄?' },
        requiredItems: ['tabung_gas', 'kertas_lakmus', 'stopwatch'],
        errorScenario: { wrongItem: 'catu_daya', errorTitle: 'Jangan Naikkan Tegangan!', errorMessage: 'Tegangan melebihi batas aman dapat merusak alat dan berbahaya!', reason: 'Tegangan berlebih dapat menyebabkan panas berlebih, kerusakan elektroda, atau bahkan ledakan pada sel yang tertutup.', solution: 'Gunakan tegangan yang direkomendasikan (6–12 V) dan catat data sebelum mengubah parameter.' },
      },
      {
        id: 5, title: 'Kesimpulan dan Aplikasi', badge: 'Tahap 5',
        desc: 'Simpulkan hasil elektrolisis. Hubungkan dengan aplikasi industri: elektroplating, pemurnian logam, produksi klorin.',
        tasks: [
          { id: 't5_1', text: 'Seret Sel Elektrolisis untuk peninjauan akhir', itemRequired: 'sel_elektrolisis' },
          { id: 't5_2', text: 'Seret Multimeter untuk pengukuran akhir', itemRequired: 'multimeter' },
          { id: 't5_3', text: 'Seret Kertas Lakmus untuk verifikasi produk', itemRequired: 'kertas_lakmus' },
        ],
        science: { title: '📚 Aplikasi Elektrolisis dalam Industri', text: 'Elektrolisis digunakan secara luas dalam: (1) Elektroplating — melapisi logam dengan logam lain untuk proteksi/estetika, (2) Pemurnian Tembaga — anoda Cu kotor larut, Cu murni mengendap di katoda, (3) Produksi Klorin dan NaOH — dari elektrolisis NaCl (Proses Klor-Alkali), (4) Produksi Aluminium — dari bauksit cair (Proses Hall-Héroult).' },
        requiredItems: ['sel_elektrolisis', 'multimeter', 'kertas_lakmus'],
        errorScenario: { wrongItem: 'larutan_h2so4', errorTitle: 'Larutan Tidak Sesuai Tahap', errorMessage: 'Pada tahap ini hanya perlu verifikasi dan kesimpulan!', reason: 'Menambahkan larutan baru di tahap kesimpulan tidak diperlukan dan dapat mengontaminasi data yang sudah dikumpulkan.', solution: 'Gunakan data yang sudah terkumpul untuk menyimpulkan hasil elektrolisis.' },
      },
    ],

    quiz: [
      { q: 'Elektrolisis adalah proses…', options: ['Pembakaran senyawa oleh panas', 'Penguraian senyawa oleh energi listrik', 'Pembentukan senyawa dari unsur', 'Penyaringan larutan'], answer: 1, explanation: 'Elektrolisis menggunakan energi listrik untuk menguraikan senyawa dalam larutan atau lelehan menjadi komponen-komponennya.' },
      { q: 'Pada sel elektrolisis, reaksi oksidasi terjadi di…', options: ['Katoda (-)', 'Anoda (+)', 'Larutan elektrolit', 'Kabel penghubung'], answer: 1, explanation: 'Anoda (+) adalah elektroda yang terhubung ke kutub positif sumber arus. Di sinilah terjadi oksidasi (pelepasan elektron oleh anion).' },
      { q: 'Reaksi yang terjadi di katoda (-) pada elektrolisis larutan NaCl adalah…', options: ['2Cl⁻ → Cl₂ + 2e⁻', '2H₂O + 2e⁻ → H₂ + 2OH⁻', 'Na⁺ + e⁻ → Na', 'O₂ + 4H⁺ + 4e⁻ → 2H₂O'], answer: 1, explanation: 'Di katoda, ion H₂O dari air direduksi menghasilkan gas H₂ dan ion OH⁻. Ion Na⁺ lebih sulit direduksi dari H₂O.' },
      { q: 'Hukum Faraday menyatakan bahwa massa produk elektrolisis berbanding lurus dengan…', options: ['Suhu larutan', 'Muatan listrik yang dialirkan (I × t)', 'Konsentrasi larutan', 'Jenis elektroda'], answer: 1, explanation: 'Hukum Faraday: w = (M × I × t) / (n × F). Massa produk (w) berbanding lurus dengan arus (I) dan waktu (t), yaitu muatan total yang dialirkan.' },
      { q: 'Aplikasi elektrolisis dalam industri yang menggunakan tembaga sebagai anoda adalah…', options: ['Produksi aluminium', 'Pemurnian tembaga (copper refining)', 'Produksi klorin', 'Pembuatan baterai'], answer: 1, explanation: 'Dalam pemurnian tembaga, anoda tembaga kotor larut dan Cu²⁺ mengendap sebagai tembaga murni di katoda. Pengotor tidak ikut mengendap.' },
      { q: 'Konstanta Faraday (F) bernilai…', options: ['1.000 C/mol', '6.022 × 10²³ C/mol', '96.485 C/mol', '8.314 J/mol'], answer: 2, explanation: 'Konstanta Faraday F = 96.485 C/mol adalah muatan 1 mol elektron. Nilainya digunakan dalam perhitungan Hukum Faraday.' },
      { q: 'Gas yang dihasilkan di katoda pada elektrolisis H₂SO₄ encer adalah…', options: ['Oksigen (O₂)', 'Hidrogen (H₂)', 'Sulfur dioksida (SO₂)', 'Hidrogen sulfida (H₂S)'], answer: 1, explanation: '2H₂O + 2e⁻ → H₂ + 2OH⁻. Gas H₂ dihasilkan di katoda. Di anoda dihasilkan O₂ dari oksidasi H₂O.' },
      { q: 'Elektroplating bertujuan untuk…', options: ['Melarutkan logam dalam asam', 'Melapisi suatu logam dengan logam lain menggunakan elektrolisis', 'Membuat paduan logam', 'Menentukan kadar logam dalam larutan'], answer: 1, explanation: 'Elektroplating memanfaatkan elektrolisis untuk mendeposisi lapisan tipis logam (seperti Cr, Ni, Au) pada permukaan logam lain untuk perlindungan korosi atau estetika.' },
      { q: 'Jika arus 2A dialirkan selama 2 jam pada elektrolisis CuSO₄, berapa mol elektron yang berpindah? (F = 96.500 C/mol)', options: ['0,074 mol', '0,149 mol', '0,30 mol', '1,0 mol'], answer: 1, explanation: 'Muatan = I × t = 2 × (2 × 3600) = 14.400 C. Mol elektron = 14.400 / 96.500 = 0,149 mol' },
      { q: 'APD apa yang sangat penting saat elektrolisis NaCl karena gas yang dihasilkan?', options: ['Hanya sarung tangan', 'Jas lab, kacamata, sarung tangan, dan pastikan ventilasi baik (gas Cl₂ beracun!)', 'Hanya masker biasa', 'Tidak perlu APD khusus'], answer: 1, explanation: 'Cl₂ adalah gas beracun dan korosif yang dapat menyebabkan iritasi parah pada saluran pernapasan. Ventilasi baik, masker respirator, dan APD lengkap sangat penting. Dalam simulasi ini semua bersifat virtual.' },
    ],
  };

  /* ── Public API ──────────────────────────────────────────── */
  const labs = { biodiesel, titrasi, destilasi, elektrolisis };

  function getLab(id) { return labs[id] || null; }
  function getAllLabs() { return Object.values(labs); }

  return { getLab, getAllLabs };
})();
