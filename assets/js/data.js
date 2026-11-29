window.PORTFOLIO_PROJECTS = [
  {"id":"landlord","number":"01","title":"LANDLORD","type":"3D BROWSER GAME","category":"creative","image":"https://raw.githubusercontent.com/lamberthrumpaidus/LANDLORD/main/docs/preview-desktop-ingame.png","imageFallback":"assets/images/cyberpunk.webp","repository":"https://github.com/lamberthrumpaidus/LANDLORD","summary":"Permainan petualangan tiga dimensi berbasis peramban dengan dunia eksplorasi, navigasi, dan interaksi pemain.","problem":"Mengembangkan eksplorasi tiga dimensi yang dapat dimainkan melalui peramban.","approach":"Menggunakan Three.js, sistem kontrol lintas perangkat, dan lingkungan permainan interaktif.","outcome":"Game 3D dengan dokumentasi tampilan gameplay, menu, dan kontrol perangkat seluler maupun komputer.","reflection":"Optimalisasi performa dan kontrol lintas perangkat penting untuk pengembangan 3D web.","stack":["JavaScript","Three.js","WebGL","Game Design"],"accent":"#a9cbb4","badge":"Interactive 3D Game"},

  {
    "id": "rubaka",
    "number": "01",
    "title": "Rubaka Action Platformer",
    "type": "GAME ENGINEERING",
    "category": "creative",
    "image": "https://raw.githubusercontent.com/lamberthrumpaidus/Rubaka/main/Screenshot.png",
    "imageFallback": "assets/images/rubaka.webp",
    "repository": "https://github.com/lamberthrumpaidus/Rubaka",
    "summary": "Permainan platformer dua dimensi berbasis HTML5 Canvas dengan mekanisme tabrakan, fisika sederhana, dan audio sintetis.",
    "problem": "Membangun permainan interaktif yang ringan, tanpa bergantung pada mesin permainan pihak ketiga.",
    "approach": "Memisahkan state permainan, pembaruan fisika, dan proses menggambar ke dalam loop Canvas. Efek audio dirancang melalui Web Audio API.",
    "outcome": "Prototipe game yang dapat dimainkan melalui peramban, dengan kontrol, interaksi antarkarakter, dan elemen audio yang terhubung.",
    "reflection": "Mengasah cara menyusun sistem animasi, mendeteksi tabrakan, dan mengelola pengalaman pengguna waktu nyata.",
    "stack": [
      "HTML5 Canvas",
      "JavaScript",
      "Web Audio API",
      "Game Physics"
    ],
    "accent": "#7ce8d3",
    "badge": "Interactive Game",
    "en": {
      "summary": "A lightweight 2D Canvas platformer with collisions, basic physics, and synthesized audio.",
      "problem": "Build an interactive game without third-party game engines.",
      "approach": "Separate game state, physics updates, and rendering; use Web Audio for feedback.",
      "outcome": "A browser-playable prototype with controls, character interactions, and audio."
    }
  },
  {
    "id": "omni",
    "number": "02",
    "title": "Omni-Science Computing Lab",
    "type": "SCIENTIFIC COMPUTING",
    "category": "science",
    "image": "https://raw.githubusercontent.com/lamberthrumpaidus/Omni_Science/main/Screenshot.png",
    "imageFallback": "assets/images/omni.webp",
    "repository": "https://github.com/lamberthrumpaidus/Omni_Science",
    "summary": "Laboratorium komputasi ilmiah berbasis web untuk menjelajahi kalkulus numerik, fisika, dan formula interaktif.",
    "problem": "Membuat perhitungan ilmiah yang kompleks lebih mudah digunakan dan dipahami di dalam antarmuka web.",
    "approach": "Menggabungkan metode Simpson 1/3, pendekatan turunan numerik, katalog rumus, dan antarmuka berbasis data.",
    "outcome": "Rancangan laboratorium komputasi dengan pilihan formula, masukan nilai, dan hasil perhitungan terstruktur.",
    "reflection": "Memperdalam pemodelan numerik dan pentingnya validasi masukan dalam aplikasi saintifik.",
    "stack": [
      "Numerical Methods",
      "JavaScript",
      "Calculus",
      "Data-Driven UI"
    ],
    "accent": "#91b5ff",
    "badge": "Scientific Tools",
    "en": {
      "summary": "A browser-based scientific computing lab for numerical calculus and interactive formulas.",
      "problem": "Make complex scientific calculations easier to explore in a web interface.",
      "approach": "Combine Simpson 1/3 integration, numerical differentiation, and a data-driven formula catalog.",
      "outcome": "A structured scientific interface for choosing formulas, entering values, and reviewing results."
    }
  },
  {
    "id": "skripsi",
    "number": "03",
    "title": "SkripsiAja Research Portal",
    "type": "ACADEMIC RESEARCH",
    "category": "science",
    "image": "assets/images/skripsi.webp",
    "repository": "https://github.com/lamberthrumpaidus/profil/blob/main/docs/case-studies/skripsi.md",
    "repositoryKind": "archive",
    "summary": "Konsep portal riset akademik dengan penelusuran literatur dan dukungan penulisan sitasi.",
    "problem": "Pengelolaan referensi secara manual membuat mahasiswa lebih mudah salah menulis format sitasi.",
    "approach": "Menyusun alur pencarian sumber dan format sitasi APA, MLA, IEEE, serta Harvard ke dalam portal yang lebih intuitif.",
    "outcome": "Prototipe antarmuka pencarian dan pembentukan format rujukan untuk membantu pekerjaan akademik.",
    "reflection": "Konsistensi format dan pemeriksaan metadata sumber tetap penting sebelum sitasi digunakan dalam karya ilmiah.",
    "stack": [
      "Academic Search",
      "Citation Formats",
      "UI Design",
      "JavaScript"
    ],
    "accent": "#b1a2ff",
    "badge": "Research Portal",
    "en": {
      "summary": "An academic research portal concept with citation support.",
      "problem": "Reduce common mistakes in manually formatted academic references.",
      "approach": "Design a search flow and citation formatting for APA, MLA, IEEE, and Harvard.",
      "outcome": "A prototype for literature exploration and citation formatting."
    }
  },
  {
    "id": "hunter",
    "number": "04",
    "title": "HunterAttack: Agentic AI Breach",
    "type": "CYBER DEFENSE SIMULATION",
    "category": "creative",
    "image": "assets/images/hunter.webp",
    "repository": "https://github.com/lamberthrumpaidus/profil/blob/main/docs/case-studies/hunter.md",
    "repositoryKind": "archive",
    "summary": "Simulasi aksi bertema keamanan siber dengan partikel dinamis, eskalasi ancaman, dan suara sintetis.",
    "problem": "Membuat topik ancaman digital lebih menarik melalui pengalaman yang interaktif dan tidak berat dijalankan.",
    "approach": "Merancang mekanik pergerakan, pola musuh, animasi partikel, dan umpan balik suara menggunakan Canvas serta Web Audio.",
    "outcome": "Pengalaman game berbasis browser yang menggabungkan mekanik survival dan tema pertahanan digital.",
    "reflection": "Simulasi game adalah media edukasi visual, bukan pengganti pengujian keamanan sistem yang sebenarnya.",
    "stack": [
      "Canvas 2D",
      "JavaScript",
      "Particle Systems",
      "Web Audio"
    ],
    "accent": "#f29bc1",
    "badge": "Cyber Simulation",
    "en": {
      "summary": "A cyber-themed action simulation with dynamic particles and synthesized audio.",
      "problem": "Make digital threat themes more engaging through lightweight interaction.",
      "approach": "Design movement, enemy patterns, particle animations, and audio feedback.",
      "outcome": "A browser-based survival game experience with a cyber defense theme."
    }
  },
  {
    "id": "cyberpunk",
    "number": "05",
    "title": "3D Cyberpunk Universe",
    "type": "CREATIVE WEBGL",
    "category": "creative",
    "image": "assets/images/cyberpunk.webp",
    "repository": "https://github.com/lamberthrumpaidus/profil/blob/main/docs/case-studies/cyberpunk.md",
    "repositoryKind": "archive",
    "summary": "Eksperimen ruang tiga dimensi dengan transisi kamera, objek prosedural, dan atmosfer visual futuristik.",
    "problem": "Menghadirkan pengalaman visual 3D yang menarik tanpa mengorbankan kemudahan navigasi.",
    "approach": "Memanfaatkan Three.js dan WebGL untuk menyusun geometri, sistem kamera, pencahayaan, serta animasi antarsudut pandang.",
    "outcome": "Eksplorasi dunia digital 3D yang merespons interaksi pengguna di dalam browser.",
    "reflection": "Eksperimen ini membantu memahami optimasi render dan cara membuat antarmuka 3D tetap ramah perangkat berbeda.",
    "stack": [
      "Three.js",
      "WebGL",
      "GSAP",
      "JavaScript"
    ],
    "accent": "#a7a8fa",
    "badge": "3D Experience",
    "en": {
      "summary": "An interactive 3D world with camera transitions and futuristic visuals.",
      "problem": "Deliver a compelling 3D experience without difficult navigation.",
      "approach": "Use Three.js, WebGL, lighting, procedural objects, and animated cameras.",
      "outcome": "A browser-based 3D environment for interactive exploration."
    }
  },
  {
    "id": "soopee",
    "number": "06",
    "title": "Soopee E-Commerce Platform",
    "type": "WEB APPLICATION",
    "category": "web",
    "image": "assets/images/soopee.webp",
    "repository": "https://github.com/lamberthrumpaidus/profil/blob/main/docs/case-studies/soopee.md",
    "repositoryKind": "archive",
    "summary": "Konsep e-commerce dengan katalog, keranjang, penawaran, kalkulasi diskon, dan alur checkout.",
    "problem": "Perubahan stok, diskon, dan keranjang perlu tampil konsisten sepanjang perjalanan belanja pengguna.",
    "approach": "Menyusun logika state keranjang, perhitungan biaya, penawaran flash sale, dan tampilan ringkasan pembayaran.",
    "outcome": "Rangkaian antarmuka belanja dari penelusuran produk hingga ringkasan pesanan dengan pembayaran berbentuk simulasi.",
    "reflection": "Konsistensi data dan kejelasan informasi pembayaran adalah kunci pengalaman pengguna dalam aplikasi transaksi.",
    "stack": [
      "JavaScript",
      "State Management",
      "Vite",
      "E-Commerce UI"
    ],
    "accent": "#f9b781",
    "badge": "Commerce UI",
    "en": {
      "summary": "An e-commerce concept with catalog, cart, discounts, and checkout screens.",
      "problem": "Keep cart, inventory, and discounts consistent throughout the shopping journey.",
      "approach": "Design shared cart state, pricing logic, flash deals, and payment summaries.",
      "outcome": "An end-to-end shopping flow with a payment simulation."
    }
  },
  {
    "id": "scraper",
    "number": "07",
    "title": "Scraper Nexus Terminal",
    "type": "DATA AUTOMATION",
    "category": "web",
    "image": "assets/images/scraper.webp",
    "repository": "https://github.com/lamberthrumpaidus/profil/blob/main/docs/case-studies/scraper.md",
    "repositoryKind": "archive",
    "summary": "Antarmuka monitoring ekstraksi data dengan streaming status proses dan rencana ekspor spreadsheet.",
    "problem": "Pekerjaan ekstraksi data bisa sulit diawasi apabila prosesnya berjalan tanpa status yang terlihat.",
    "approach": "Menyusun antarmuka terminal proses, arsitektur Node/Express, SSE untuk log progres, dan format ekspor tabel.",
    "outcome": "Konsep alat pemantau pengumpulan data berbasis web dengan keluaran yang dapat dianalisis lebih lanjut.",
    "reflection": "Pengumpulan data web perlu mematuhi ketentuan situs, privasi, dan batas akses sumber.",
    "stack": [
      "Node.js",
      "Express",
      "SSE",
      "Cheerio",
      "Puppeteer"
    ],
    "accent": "#a4d8fc",
    "badge": "Data Tool",
    "en": {
      "summary": "A data collection monitoring interface with live process logs and spreadsheet export concept.",
      "problem": "Help operators see what is happening during long-running extraction jobs.",
      "approach": "Structure a Node/Express-based service with SSE log streaming and tabular output.",
      "outcome": "A browser-based concept for monitoring and reviewing extraction jobs."
    }
  },
  {
    "id": "arcade",
    "number": "08",
    "title": "20-in-1 Arcade Collection",
    "type": "JAVASCRIPT GAMES",
    "category": "creative",
    "image": "https://raw.githubusercontent.com/lamberthrumpaidus/Arcade_Collection_Game/main/Screenshot.png",
    "imageFallback": "assets/images/arcade.webp",
    "repository": "https://github.com/lamberthrumpaidus/Arcade_Collection_Game",
    "summary": "Koleksi konsep game klasik dalam satu portal dengan sistem perpindahan antarpermainan.",
    "problem": "Ketika banyak permainan digabung, event listener dan timer harus dibersihkan saat berpindah game.",
    "approach": "Merancang pengelola lifecycle untuk memulai dan menghentikan permainan, memisahkan state, dan menyimpan skor lokal.",
    "outcome": "Portal arcade browser yang menyatukan beragam mekanik permainan, seperti Snake dan Pong, dalam satu pengalaman.",
    "reflection": "Prinsip lifecycle management berguna di aplikasi apa pun yang memiliki banyak modul interaktif.",
    "stack": [
      "Vanilla JavaScript",
      "HTML5 Canvas",
      "Local Storage",
      "UI State"
    ],
    "accent": "#adf1d2",
    "badge": "Arcade Hub",
    "en": {
      "summary": "A multi-game arcade concept with navigation between classic browser games.",
      "problem": "Prevent timers and event listeners from lingering when switching games.",
      "approach": "Design a shared lifecycle manager and local high-score storage.",
      "outcome": "A browser arcade combining several gameplay mechanics."
    }
  }
];
window.PORTFOLIO_SKILLS = [
  {
    "icon": "code",
    "title": [
      "Web Engineering",
      "Web Engineering"
    ],
    "desc": [
      "Membangun struktur UI, logika aplikasi, dan alur interaktif yang dapat diuji.",
      "Developing UI structures, application logic, and testable user journeys."
    ],
    "tags": [
      "HTML / CSS",
      "JavaScript",
      "Vite",
      "Node.js",
      "Express",
      "Git / GitHub"
    ]
  },
  {
    "icon": "layers",
    "title": [
      "Desain & Pengalaman",
      "Design & Experience"
    ],
    "desc": [
      "Menyederhanakan masalah kompleks lewat antarmuka, komponen, dan navigasi yang jelas.",
      "Simplifying complex problems through interfaces, components, and clear navigation."
    ],
    "tags": [
      "Responsive Design",
      "UI Prototyping",
      "Figma",
      "Accessibility",
      "Interaction Design"
    ]
  },
  {
    "icon": "terminal",
    "title": [
      "Keamanan & Data",
      "Security & Data"
    ],
    "desc": [
      "Bereksperimen dengan simulasi ancaman, automasi, dan pengolahan data secara bertanggung jawab.",
      "Exploring threat simulations, automation, and responsible data processing."
    ],
    "tags": [
      "Cybersecurity Concepts",
      "SSE",
      "Cheerio",
      "Puppeteer",
      "Data Pipelines"
    ]
  },
  {
    "icon": "globe",
    "title": [
      "Komputasi Kreatif",
      "Creative Computing"
    ],
    "desc": [
      "Memadukan logika teknis dengan animasi, visual interaktif, audio, dan komputasi ilmiah.",
      "Combining technical logic with animation, interactive visuals, audio, and science tools."
    ],
    "tags": [
      "HTML5 Canvas",
      "Web Audio",
      "Three.js",
      "WebGL",
      "Numerical Methods"
    ]
  }
];
window.PORTFOLIO_STEPS = [
  {
    "number": "01",
    "icon": "◇",
    "title": [
      "Memahami",
      "Understand"
    ],
    "desc": [
      "Mendefinisikan tujuan, pengguna, tantangan, dan kriteria keberhasilan sejak awal.",
      "Define goals, users, constraints, and success criteria from the start."
    ]
  },
  {
    "number": "02",
    "icon": "⌘",
    "title": [
      "Merancang",
      "Design"
    ],
    "desc": [
      "Membuat alur, prototipe, dan struktur informasi sebelum menulis kode.",
      "Plan information architecture, flows, and prototypes before coding."
    ]
  },
  {
    "number": "03",
    "icon": "{ }",
    "title": [
      "Membangun",
      "Build"
    ],
    "desc": [
      "Menerjemahkan rancangan menjadi sistem yang responsif, modular, dan mudah digunakan.",
      "Turn concepts into responsive, modular, and usable systems."
    ]
  },
  {
    "number": "04",
    "icon": "↗",
    "title": [
      "Mengevaluasi",
      "Evaluate"
    ],
    "desc": [
      "Menguji fungsi, mengumpulkan umpan balik, dan mendokumentasikan hal yang perlu ditingkatkan.",
      "Test functionality, gather feedback, and document improvements."
    ]
  }
];

window.PORTFOLIO_PROJECTS.forEach((p,i)=>p.number=String(i+1).padStart(2,'0'));

// Professional project catalog — source-backed links.
window.PORTFOLIO_PROJECTS.push(...[
  {
    "id": "ilai",
    "title": "Indie Legends Arcade Island",
    "type": "BROWSER GAME PLATFORM",
    "category": "creative",
    "image": "https://raw.githubusercontent.com/lamberthrumpaidus/Indie-Legends-Arcade-Island/main/icon-512.png",
    "imageKind": "logo",
    "repository": "https://github.com/lamberthrumpaidus/Indie-Legends-Arcade-Island",
    "demo": "https://lamberthrumpaidus.tech/ilai/",
    "summary": "Portal permainan browser dengan katalog lintas genre dan koleksi permainan yang dapat diakses secara gratis.",
    "problem": "Menyatukan berbagai permainan dalam satu akses tanpa menyulitkan pencarian dan perpindahan permainan.",
    "approach": "Menyusun katalog, navigasi permainan, dukungan offline, serta integrasi permainan unggulan dalam satu platform web.",
    "outcome": "Portal publik dengan katalog permainan, termasuk RUBAKA, LANDLORD, dan LAST ASYLUM, sebagaimana didokumentasikan pada repositori.",
    "reflection": "Pengelolaan aset, kompatibilitas perangkat, dan pengujian setiap permainan menjadi prioritas pengembangan.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "WebGL"
    ],
    "accent": "#78d8bd",
    "badge": "Game Platform",
    "en": {
      "summary": "A browser game portal with a cross-genre catalog and free access.",
      "problem": "Unify games without making discovery and navigation difficult.",
      "approach": "Build a catalog, game navigation, offline support and featured game integration.",
      "outcome": "A public portal with documented featured games, including RUBAKA, LANDLORD and LAST ASYLUM.",
      "reflection": "Asset management, device compatibility and game testing remain priorities."
    }
  },
  {
    "id": "lastasylum",
    "title": "LAST ASYLUM",
    "type": "3D SURVIVAL GAME",
    "category": "creative",
    "image": "https://raw.githubusercontent.com/lamberthrumpaidus/Last-Asylum/main/LAST_ASYLUM_logo.png",
    "imageKind": "logo",
    "repository": "https://github.com/lamberthrumpaidus/Last-Asylum",
    "demo": "https://lamberthrumpaidus.tech/lastasylum/",
    "summary": "Permainan survival 3D berbasis browser dengan eksplorasi hutan, perburuan, memasak, perdagangan, dan pengembangan markas.",
    "problem": "Menghubungkan kegiatan bertahan hidup dan pengelolaan sumber daya dalam satu siklus permainan.",
    "approach": "Menyusun sistem perburuan, bahan makanan, pelanggan, koin, peningkatan karakter, serta kontrol komputer dan perangkat seluler.",
    "outcome": "Versi web yang dapat dibuka melalui tautan permainan; fitur dan mekanik didokumentasikan di repositori.",
    "reflection": "Keseimbangan ekonomi permainan, umpan balik visual, dan kontrol merupakan fokus iterasi berikutnya.",
    "stack": [
      "JavaScript",
      "WebGL",
      "Game Design"
    ],
    "accent": "#e1b083",
    "badge": "3D Survival",
    "en": {
      "summary": "A 3D browser survival game featuring forest exploration, hunting, cooking, trading, and base development.",
      "problem": "Connect survival and resource management into a coherent game loop.",
      "approach": "Build hunting, ingredients, customers, coins, character upgrades, and cross-device controls.",
      "outcome": "A web version with documented features and mechanics.",
      "reflection": "Game economy balance, visual feedback, and controls remain iterative priorities."
    }
  },
  {
    "id": "mentalcare",
    "title": "MentalCare",
    "type": "WELLNESS WEB APP",
    "category": "web",
    "image": "https://raw.githubusercontent.com/lamberthrumpaidus/MentalCare/main/app/assets/images/logo_bunga.png",
    "imageKind": "logo",
    "repository": "https://github.com/lamberthrumpaidus/MentalCare",
    "demo": "https://lamberthrumpaidus.tech/mentalcare/",
    "summary": "Aplikasi pendamping kesejahteraan mental mahasiswa dengan pelacakan suasana hati, jurnal harian, dan layanan konseling.",
    "problem": "Membantu mahasiswa memantau kondisi emosional dan mengakses dukungan kesejahteraan mental secara terstruktur.",
    "approach": "Membangun aplikasi lintas platform menggunakan Flutter dan penyimpanan lokal SQLite Web.",
    "outcome": "Aplikasi web responsif dengan fitur pelacakan mood, jurnal, seminar, dan reservasi konselor.",
    "reflection": "Isolasi penyimpanan lokal dan desain yang menenangkan mendukung privasi serta kenyamanan pengguna.",
    "stack": [
      "Flutter Web",
      "Dart",
      "SQLite WASM",
      "Responsive UI"
    ],
    "accent": "#6fcf97",
    "badge": "Wellness App",
    "en": {
      "summary": "A student mental wellness companion app with mood tracking, daily journaling, and counseling booking.",
      "problem": "Help students monitor emotional well-being and access structured wellness support.",
      "approach": "Build a cross-platform application with Flutter and local Web SQLite storage.",
      "outcome": "A responsive web app featuring mood logs, journaling, seminars, and counselor booking.",
      "reflection": "Local storage isolation and calm UI design support user privacy and comfort."
    }
  },
  {
    "id": "pixelpay",
    "title": "PixelPay",
    "type": "FINTECH INTERFACE",
    "category": "web",
    "image": "https://raw.githubusercontent.com/lamberthrumpaidus/pixelpay/main/app-logo.svg",
    "imageKind": "logo",
    "repository": "https://github.com/lamberthrumpaidus/pixelpay",
    "demo": "https://lamberthrumpaidus.tech/pixelpay/",
    "summary": "Antarmuka layanan transaksi digital dan top-up modern dengan alur pemilihan produk yang cepat dan responsif.",
    "problem": "Menyederhanakan alur pemilihan nominal, metode pembayaran, dan ringkasan transaksi digital.",
    "approach": "Merancang antarmuka modular berbasis HTML, CSS, dan JavaScript dengan validasi masukan interaktif.",
    "outcome": "Portal layanan top-up digital yang ringan, responsif di desktop maupun seluler.",
    "reflection": "Kejelasan status transaksi dan aksesibilitas formulir menjadi faktor utama pengalaman pengguna.",
    "stack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "FinTech UI"
    ],
    "accent": "#38bdf8",
    "badge": "FinTech UI",
    "en": {
      "summary": "A modern digital transaction and top-up interface with fast, responsive product selection.",
      "problem": "Simplify denomination selection, payment method picking, and order summaries.",
      "approach": "Design a modular HTML/CSS/JS interface with interactive input validation.",
      "outcome": "A lightweight, responsive digital top-up web portal for desktop and mobile.",
      "reflection": "Clear transaction status and accessible forms are essential for user trust."
    }
  }
]);
window.PORTFOLIO_PROJECTS.forEach((p,i)=>{p.number=String(i+1).padStart(2,'0');if(p.id==='landlord')p.demo='https://lamberthrumpaidus.tech/landlord/';if(p.id==='rubaka')p.demo='https://lamberthrumpaidus.tech/rubaka/';if(p.id==='omni')p.demo='https://lamberthrumpaidus.tech/omniscience/';if(p.id==='arcade')p.demo='https://lamberthrumpaidus.tech/arcade/';if(p.id==='landlord')delete p.imageFallback;});

window.PORTFOLIO_ACADEMIC = [
  {
    "id": "average-score",
    "title": "Average Score App",
    "type": "ACADEMIC PROJECT · C++",
    "category": "academic",
    "image": "https://raw.githubusercontent.com/lamberthrumpaidus/sandbox_projects/main/collections/01-programming-languages/FINAL_PROJECT_ALGORITMA/Screenshot.png",
    "repository": "https://github.com/lamberthrumpaidus/sandbox_projects/tree/main/collections/01-programming-languages/FINAL_PROJECT_ALGORITMA",
    "evidence": "https://raw.githubusercontent.com/lamberthrumpaidus/sandbox_projects/main/collections/01-programming-languages/FINAL_PROJECT_ALGORITMA/Screenshot1.png",
    "summary": "Aplikasi konsol untuk menghitung nilai rata-rata, dikembangkan sebagai proyek kelompok.",
    "role": "Ketua tim dan kontributor pengembangan",
    "problem": "Menyederhanakan penghitungan rata-rata dari sekumpulan nilai numerik.",
    "approach": "Merancang menu konsol, masukan nilai, perhitungan rata-rata, pengaturan nama ruang, dan pengulangan program menggunakan C++.",
    "outcome": "Aplikasi konsol dengan menu dan alur penghitungan yang terdokumentasi.",
    "reflection": "Proyek melatih koordinasi tim, penerapan algoritma dasar, dan pengujian alur masukan.",
    "stack": [
      "C++",
      "Algoritma",
      "Console application"
    ],
    "en": {
      "summary": "A console application for calculating average scores, developed as a team project.",
      "role": "Team lead and development contributor",
      "problem": "Simplify the calculation of averages from numerical scores.",
      "approach": "Design console menus, numeric input, average calculations, room naming, and repeat execution in C++.",
      "outcome": "A console application with documented menu and calculation flow.",
      "reflection": "The project developed teamwork, fundamental algorithm skills, and input-flow testing."
    }
  },
  {
    "id": "student-oop",
    "title": "Pemodelan kelas dan objek mahasiswa",
    "type": "ACADEMIC PROJECT · C#",
    "category": "academic",
    "repository": "https://github.com/lamberthrumpaidus/sandbox_projects/tree/main/collections/01-programming-languages/Pemrograman_Praktikum/TUGAS%20CLASS%20OBJECT%20MAHASISWA%205826",
    "code": "internal class Mahasiswa\n{\n    public string Nim { get; set; }\n    public string Nama { get; set; }\n    public float Ipk { get; set; }\n\n    public void Isikrs()\n    {\n        Console.WriteLine(\n            \"{0} sedang melakukan proses Krs\\n\",\n            Nama);\n    }\n}",
    "summary": "Tugas praktikum pemrograman berorientasi objek untuk memodelkan data dan perilaku mahasiswa.",
    "role": "Tugas praktikum pemrograman berorientasi objek",
    "problem": "Merepresentasikan data dan perilaku mahasiswa dalam struktur program yang dapat digunakan kembali.",
    "approach": "Mendefinisikan kelas Mahasiswa, properti NIM, nama, dan IPK, serta metode Registrasi dan Isikrs menggunakan C#.",
    "outcome": "Program konsol membuat dua objek mahasiswa dan memanggil metode masing-masing. Data dalam kode adalah contoh simulasi, bukan catatan akademik aktual.",
    "reflection": "Pemisahan properti dan metode membantu memahami enkapsulasi serta penggunaan objek dalam program.",
    "stack": [
      "C#",
      "OOP",
      ".NET"
    ],
    "en": {
      "title": "Student class and object modeling",
      "summary": "An object-oriented programming lab assignment modeling student data and behavior.",
      "role": "Object-oriented programming lab assignment",
      "problem": "Represent student data and behavior in a reusable program structure.",
      "approach": "Define a Mahasiswa class, student ID, name and GPA properties, and Registrasi and Isikrs methods in C#.",
      "outcome": "A console program creates two student objects and invokes their methods. The data is illustrative, not actual academic records.",
      "reflection": "Separating properties and methods helps explain encapsulation and object usage."
    }
  }
];
