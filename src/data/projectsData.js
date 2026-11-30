import healthify from '../assets/png/products/healti.png'
import finot from '../assets/png/products/FiNot.png'
import welltrack from '../assets/png/products/welltrack.png'
import gamesTwenti from '../assets/png/products/games.png'
import mita from '../assets/png/products/mita-test.png'
import simaggot from '../assets/png/products/simaggot.png'
import bemfsti from '../assets/png/products/bemfsti.png'
import twentiLogo from '../assets/png/products/twenti-logo.png'
import pjli from '../assets/png/products/pjli.png'
import unocoffee from '../assets/png/products/unocoffee.png'
import khrenaLogo from '../assets/png/products/khrena-logo.svg'
import normiLogo from '../assets/png/products/normi-logo.svg'
import healthalkLogo from '../assets/png/products/healthalk-logo.webp'

// Deskripsi proyek lama tetap memakai tulisan asli dari versi sebelumnya.
// Yang baru hanya produk Twenti Studio yang belum pernah dimasukkan.
//
// `role`         = jabatan yang dipegang di proyek itu, tampil di kartu.
// `scope`        = pengelompokan internal untuk statistik di hero, tidak ditampilkan.
// `featured`     = tampil besar di beranda dan di baris atas halaman Proyek.
// `categories`   = dipakai filter. Satu proyek boleh masuk lebih dari satu.
// `contribution` = daftar poin kerja nyata, disembunyikan di balik toggle
//                  "Lihat kontribusi" di kartu. Proyek yang ada di resume
//                  (Noel_Sipayung_Resume-v2.pdf: Normi Chat, Agentic LMS,
//                  Healthalk, Khrena, Unocoffee, FiNot) memakai poin resume
//                  itu apa adanya untuk versi Inggris. Healthify, Well Track,
//                  MiTa, dan PJLI masih memakai poin dari PDF Portfolio lama.
//                  Sisanya diturunkan dari kalimat `desc` supaya tidak ada
//                  klaim baru yang dikarang.
//
// `tags` sengaja tidak diterjemahkan: istilahnya dipakai apa adanya di kedua
// bahasa, dan menerjemahkannya justru membuat kartu sulit dipindai perekrut.

// Label filter. Urutannya menentukan urutan tombol.
export const projectCategories = [
    { key: 'semua', label: { en: 'All', id: 'Semua' } },
    { key: 'produk', label: { en: 'Product', id: 'Produk' } },
    { key: 'engineering', label: { en: 'Engineering', id: 'Engineering' } },
    { key: 'qa', label: { en: 'Quality Assurance', id: 'Quality Assurance' } },
    { key: 'organisasi', label: { en: 'Organisation', id: 'Organisasi' } },
]

export const projectsData = [
    {
        id: 'twenti-studio',
        name: 'Twenti Studio',
        kind: { en: 'App Studio', id: 'App Studio' },
        context: 'Twenti Studio',
        role: { en: 'Product Development', id: 'Product Development' },
        scope: null,
        featured: true,
        categories: ['produk'],
        desc: {
            en: 'Managing product requirements and feature priorities for an app development agency site, focused on the user experience and on making the service path legible.',
            id: 'Mengelola kebutuhan produk dan prioritas fitur untuk website layanan pembuatan aplikasi, dengan fokus pada pengalaman pengguna dan kejelasan alur layanan.',
        },
        contribution: {
            en: [
                'Managed product requirements and feature priorities for the studio’s own agency site.',
                'Focused the site’s user experience on making the service path legible for prospective clients.',
            ],
            id: [
                'Mengelola kebutuhan produk dan prioritas fitur untuk situs agensi milik studio sendiri.',
                'Memfokuskan pengalaman pengguna situs agar alur layanan mudah dipahami calon klien.',
            ],
        },
        tags: ['Product Planning', 'Web Product', 'Stakeholder Needs'],
        image: twentiLogo,
        imageFit: 'contain',
        demo: 'https://twenti.studio',
        code: null,
        status: null,
    },
    {
        id: 'khrena',
        name: 'Khrena',
        kind: {
            en: 'Esports Tournament Marketplace',
            id: 'Marketplace Turnamen Esports',
        },
        context: 'Twenti Studio',
        role: { en: 'Product Management & QA', id: 'Manajemen Produk & QA' },
        scope: 'managed',
        featured: true,
        categories: ['produk', 'qa'],
        desc: {
            en: 'A marketplace where players and organisers discover, register for, and pay into esports tournaments across games like Valorant, Mobile Legends, and Counter-Strike 2. I set the product requirements for the registration and staged prize disbursement flow, then tested the payment path end to end before release.',
            id: 'Marketplace tempat pemain dan penyelenggara menemukan, mendaftar, dan membayar turnamen esports lintas game seperti Valorant, Mobile Legends, dan Counter-Strike 2. Saya menyusun kebutuhan produk untuk alur pendaftaran dan pencairan hadiah bertahap, lalu menguji alur pembayarannya secara menyeluruh sebelum dirilis.',
        },
        contribution: {
            en: [
                'Wrote the product requirements for tournament registration and staged prize disbursement for games such as Valorant, Mobile Legends, and Counter-Strike 2.',
                'Tested the payment flow end to end before release.',
            ],
            id: [
                'Menyusun requirement produk untuk pendaftaran turnamen dan pencairan hadiah bertahap untuk game seperti Valorant, Mobile Legends, dan Counter-Strike 2.',
                'Menguji alur pembayaran secara end to end sebelum rilis.',
            ],
        },
        tags: ['Product Requirement', 'Payment Flow QA', 'Tournament Rules'],
        image: khrenaLogo,
        imageFit: 'contain',
        demo: 'https://khrena.com',
        code: null,
        status: null,
    },
    {
        // Nama, kind, dan konteks disesuaikan dengan situs yang sudah live:
        // "Unocoffee Express, Kopi keliling Samarinda", fitur utamanya mencari
        // rider terdekat plus menu. Sebelumnya masih tebakan saya.
        id: 'unocoffee',
        name: 'Unocoffee Express',
        kind: {
            en: 'Rider Locator & Digital Menu',
            id: 'Rider Locator & Digital Menu',
        },
        context: {
            en: 'Unocoffee Express, Samarinda',
            id: 'Unocoffee Express, Samarinda',
        },
        role: { en: 'Product Discovery', id: 'Product Discovery' },
        scope: null,
        featured: true,
        categories: ['produk'],
        desc: {
            en: 'A roaming coffee service where customers can see which rider is selling nearest to them and open the route. I helped map the operational problems happening on the ground and turn them into use cases, which became the basis for the software that was then built.',
            id: 'Layanan kopi keliling yang pembelinya bisa melihat rider mana yang sedang berjualan paling dekat, lalu membuka rutenya. Saya membantu memetakan masalah operasional yang terjadi di lapangan dan menerjemahkannya menjadi use case, sebagai dasar perangkat lunak yang kemudian dibangun.',
        },
        contribution: {
            en: [
                'Helped map the operational problems riders faced in the field and turned them into use cases.',
                'Analyzed the requirements for the rider locator and digital menu, which became the basis for the software the team built.',
            ],
            id: [
                'Membantu memetakan masalah operasional yang dihadapi rider di lapangan dan menerjemahkannya menjadi use case.',
                'Menganalisis requirement untuk rider locator dan menu digital, yang menjadi dasar perangkat lunak yang dibangun tim.',
            ],
        },
        tags: ['Use Case Mapping', 'Requirement Analysis', 'Problem Discovery'],
        image: unocoffee,
        demo: 'https://unocoffee.id',
        code: null,
        status: null,
    },
    {
        // Deskripsi produk dari halaman normi.chat ("Dari obrolan jadi
        // rencana", dipanggil lewat @normi di grup). Periode dari Noel.
        id: 'normi-chat',
        name: 'Normi Chat',
        kind: {
            en: 'AI Group Chat Assistant',
            id: 'AI Group Chat Assistant',
        },
        context: { en: 'Sep – Nov 2026', id: 'Sep – Nov 2026' },
        role: { en: 'Product Management & QA', id: 'Manajemen Produk & QA' },
        scope: 'managed',
        featured: true,
        categories: ['produk', 'qa'],
        desc: {
            en: 'An AI assistant for group chats: members just mention @normi, and the reply lands in the shared chat so everyone reads the same answer. I shaped the product from requirements through user flow, managed the build so it stayed on plan and on schedule, and tested it before the public release.',
            id: 'Asisten AI untuk obrolan grup: anggota cukup menyebut @normi, dan jawabannya muncul di obrolan bersama supaya semua orang membaca balasan yang sama. Saya mengonsep produknya mulai dari requirement hingga userflow, mengelola pengerjaan agar sesuai rencana dan waktu, lalu mengujinya sebelum dirilis ke publik.',
        },
        contribution: {
            en: [
                'Defined the product concept and requirements for a web group chat where one shared AI, called with @normi, answers questions and summarizes discussions for the whole group.',
                'Designed the user flows for sign-in, group chat, AI mentions, and credit purchases.',
                'Set the development timeline and tracked the team’s progress against it.',
                'Tested the app before public release, reported defects to the developers, and verified the fixes.',
            ],
            id: [
                'Menyusun konsep dan requirement produk untuk web group chat tempat satu AI bersama, yang dipanggil dengan @normi, menjawab pertanyaan dan merangkum diskusi untuk seluruh anggota grup.',
                'Merancang userflow untuk login, obrolan grup, mention AI, dan pembelian kredit.',
                'Menetapkan timeline pengembangan dan memantau progres tim terhadap timeline tersebut.',
                'Menguji aplikasi sebelum rilis publik, melaporkan defect ke developer, dan memverifikasi perbaikannya.',
            ],
        },
        tags: ['Product Requirement', 'User Flow', 'Release Testing'],
        image: normiLogo,
        imageFit: 'contain',
        demo: 'https://normi.chat',
        code: null,
        status: null,
    },
    {
        // Situsnya aplikasi JS tanpa teks; deskripsi diambil dari meta
        // description-nya: "asisten penyusunan konten pembelajaran berbasis
        // RPS". Belum ada logo, jadi kartu memakai tampilan media kosong.
        id: 'agentic-lms',
        name: 'Agentic LMS ITK',
        kind: {
            en: 'AI Learning Content Assistant',
            id: 'AI Learning Content Assistant',
        },
        context: {
            en: 'Capstone Course, ITK',
            id: 'Mata Kuliah Capstone, ITK',
        },
        role: { en: 'Product Manager', id: 'Product Manager' },
        scope: 'managed',
        featured: false,
        categories: ['produk', 'qa'],
        desc: {
            en: 'An assistant that drafts learning content from a course’s semester plan (RPS), built as my capstone project. As product manager I prepared the requirements, user flow, and agentic workflow concept, split the team’s work into tasks and milestones, kept the build true to that concept, and tested the product before the final presentation.',
            id: 'Asisten penyusunan konten pembelajaran berbasis RPS (Rencana Pembelajaran Semester), dikerjakan sebagai proyek capstone. Sebagai product manager, saya menyiapkan requirement, userflow, dan konsep agentic workflow, membagi tugas tim per milestone, memastikan pengerjaan tetap sesuai konsep, lalu menguji produknya sebelum presentasi akhir.',
        },
        contribution: {
            en: [
                'Wrote the requirements and user flows for an AI assistant that helps draft learning content from a course’s semester plan (RPS).',
                'Designed the agentic workflow concept that the AI features were built on.',
                'Split the work into tasks and milestones for each team member and checked that the build matched the concept.',
                'Tested the application before the final presentation and reported issues to the team.',
            ],
            id: [
                'Menyusun requirement dan userflow untuk asisten AI yang membantu menyusun konten pembelajaran dari RPS (Rencana Pembelajaran Semester) mata kuliah.',
                'Merancang konsep agentic workflow yang menjadi dasar fitur AI-nya.',
                'Membagi pekerjaan menjadi task dan milestone untuk tiap anggota tim, lalu memeriksa hasil pengerjaan sesuai konsep.',
                'Menguji aplikasi sebelum presentasi akhir dan melaporkan masalah ke tim.',
            ],
        },
        tags: ['Agentic Workflow', 'Product Requirement', 'Milestone Planning'],
        image: null,
        demo: 'https://lms-fe-virid-iota.vercel.app',
        code: null,
        status: null,
    },
    {
        // Belum di-deploy, jadi tautannya ke repo yang berisi PRD
        // (docs/prd.md). Deskripsi produk diringkas dari PRD tersebut.
        id: 'healthalk',
        name: 'Healthalk',
        kind: {
            en: 'AI Health Journey Assistant',
            id: 'AI Health Journey Assistant',
        },
        context: {
            en: 'Hackathon Infinite Vol. 5, ITK',
            id: 'Hackathon Infinite Vol. 5, ITK',
        },
        role: { en: 'Hustler', id: 'Hustler' },
        scope: 'managed',
        featured: false,
        categories: ['produk'],
        desc: {
            en: 'An AI system that carries someone through a health concern, from describing symptoms to bringing a summary to the doctor to understanding the prescription, without retelling the story at every step. As hustler I turned the team’s brainstorm into the product concept and requirements, split the work so it was finished within 24 hours, and delivered the pitch at the final presentation. We placed third.',
            id: 'Sistem berbasis AI yang menemani perjalanan kesehatan, dari menceritakan keluhan, membawa ringkasan kondisi ke dokter, sampai memahami resep, tanpa harus mengulang cerita di setiap tahap. Sebagai hustler, saya menyusun konsep dan requirement produk dari hasil brainstorming tim, membagi tugas agar selesai dalam 24 jam, lalu membawakan pitching di presentasi akhir. Tim kami meraih juara 3.',
        },
        contribution: {
            en: [
                'Wrote the product concept and requirements based on the team’s opening brainstorm. The app links symptom reporting, research-backed health information, a summary for the doctor, and prescription explanations.',
                'Divided tasks across the team to finish the product within 24 hours.',
                'Pitched the product at the final presentation, where the team placed third.',
            ],
            id: [
                'Menyusun konsep dan requirement produk berdasarkan hasil brainstorming awal tim. Aplikasinya menghubungkan pelaporan keluhan, informasi kesehatan berbasis riset, ringkasan untuk dokter, dan penjelasan resep.',
                'Membagi tugas ke seluruh tim agar produk selesai dalam 24 jam.',
                'Membawakan pitching produk di presentasi akhir, dan tim meraih juara 3.',
            ],
        },
        tags: ['Product Requirement', 'Task Planning', 'Pitching'],
        image: healthalkLogo,
        imageFit: 'contain',
        demo: null,
        code: 'https://github.com/azpradipta/budeboys',
        status: { en: '3rd Place', id: 'Juara 3' },
    },
    {
        id: 'healthify',
        name: 'Healthify',
        kind: {
            en: 'AI Health Hoax Detector',
            id: 'AI Health Hoax Detector',
        },
        context: 'Twenti Studio',
        role: { en: 'Product Validation', id: 'Product Validation' },
        scope: 'built',
        featured: false,
        categories: ['produk'],
        desc: {
            en: 'An assistant that checks health claims against thousands of scientific publications, so people can separate what is grounded from what is merely circulating. I set the product scope, shaped the claim verification flow, and tested its output before release.',
            id: 'Asisten yang memverifikasi klaim kesehatan terhadap ribuan publikasi ilmiah, supaya pengguna bisa memisahkan informasi yang berdasar dari yang sekadar beredar. Saya menentukan cakupan produk, menyusun alur verifikasi klaim, dan menguji keluarannya sebelum rilis.',
        },
        contribution: {
            en: [
                'Evaluated AI-generated verification results against expected outcomes and the sources behind them.',
                'Reviewed user journeys for business process consistency across different usage scenarios.',
                'Identified workflow issues affecting how users read and act on a verification result.',
            ],
            id: [
                'Mengevaluasi hasil verifikasi buatan AI terhadap hasil yang diharapkan dan sumber di baliknya.',
                'Meninjau alur pengguna demi konsistensi proses bisnis di berbagai skenario penggunaan.',
                'Mengidentifikasi masalah alur kerja yang memengaruhi cara pengguna membaca dan menindaklanjuti hasil verifikasi.',
            ],
        },
        tags: ['Product Discovery', 'User Flow', 'QA'],
        image: healthify,
        demo: 'https://healthify.twenti.studio/',
        code: null,
        status: null,
    },
    {
        id: 'finot',
        name: 'FiNot',
        kind: {
            en: 'AI Personal Finance Assistant',
            id: 'AI Personal Finance Assistant',
        },
        context: 'Twenti Studio',
        role: {
            en: 'Product Validation & Development',
            id: 'Product Validation & Development',
        },
        scope: 'built',
        featured: false,
        categories: ['produk'],
        desc: {
            en: 'An income and expense tracker you run by typing a single sentence rather than filling in a long form. I designed the logging flow, set feature priorities for each version, and tested how accurately it recorded free form language.',
            id: 'Pencatat pemasukan dan pengeluaran yang cukup dijalankan dengan mengetik satu kalimat, bukan mengisi formulir panjang. Saya merancang alur pencatatannya, menetapkan prioritas fitur tiap versi, dan menguji akurasi pencatatan terhadap masukan bahasa bebas.',
        },
        contribution: {
            en: [
                'Designed the logging flow, where users record income or expenses by typing one sentence, and set feature priorities for each version.',
                'Tested how accurately the app recorded and categorized free-form input, and documented the inconsistencies.',
            ],
            id: [
                'Merancang alur pencatatan, tempat pengguna mencatat pemasukan atau pengeluaran cukup dengan mengetik satu kalimat, dan menetapkan prioritas fitur tiap versi.',
                'Menguji seberapa akurat aplikasi mencatat dan mengategorikan masukan bebas, serta mendokumentasikan ketidaksesuaiannya.',
            ],
        },
        tags: ['Product Requirement', 'UX Flow', 'Functional Testing'],
        image: finot,
        demo: 'https://fi-note.app',
        code: null,
        status: null,
    },
    {
        id: 'welltrack',
        name: 'Well Track',
        kind: {
            en: 'AI Personal Health Assistant',
            id: 'AI Personal Health Assistant',
        },
        context: 'Twenti Studio',
        role: {
            en: 'Product Development & Validation',
            id: 'Product Development & Validation',
        },
        scope: 'built',
        featured: false,
        categories: ['produk'],
        desc: {
            en: 'A daily health companion that takes complaints in everyday language, on the premise that noting how your body feels should be as easy as telling someone. I shaped the product concept and its conversation scenarios, then tested how the system responded to different ways of speaking.',
            id: 'Pendamping kesehatan harian yang menerima keluhan dalam bahasa sehari-hari, dengan premis bahwa mencatat kondisi tubuh harusnya semudah bercerita. Saya menyusun konsep produk dan skenario percakapannya, lalu menguji respons sistem terhadap berbagai gaya bahasa pengguna.',
        },
        contribution: {
            en: [
                'Validated conversational workflows across a range of health-tracking scenarios.',
                'Verified AI-generated health insights against expected user inputs and business rules.',
                'Conducted functional testing for health tracking, reporting, and recommendation features.',
                'Identified edge cases affecting user experience and data interpretation.',
            ],
            id: [
                'Memvalidasi alur percakapan di berbagai skenario pencatatan kesehatan.',
                'Memverifikasi insight kesehatan hasil AI terhadap masukan pengguna yang diharapkan dan aturan bisnis.',
                'Melakukan pengujian fungsional untuk fitur pencatatan, pelaporan, dan rekomendasi kesehatan.',
                'Mengidentifikasi kasus tepi yang memengaruhi pengalaman pengguna dan interpretasi data.',
            ],
        },
        tags: ['Product Concept', 'Scenario Design', 'QA'],
        image: welltrack,
        demo: 'https://welltrack.twenti.studio',
        code: null,
        status: null,
    },
    {
        id: 'games-twenti',
        name: 'Games Twenti',
        kind: { en: 'Digital Store', id: 'Digital Store' },
        context: 'Twenti Studio',
        role: { en: 'Product Management', id: 'Product Management' },
        scope: 'managed',
        featured: false,
        categories: ['produk'],
        desc: {
            en: 'Twenti’s official digital store for game top ups, vouchers, e-books, and social media services. I manage its feature priorities and keep the transaction path short precisely as the catalogue keeps growing.',
            id: 'Digital store resmi Twenti untuk top-up game, voucher, e-book, dan layanan media sosial. Saya mengelola prioritas fiturnya dan menjaga alur transaksi tetap pendek justru ketika katalognya terus bertambah.',
        },
        contribution: {
            en: [
                'Managed feature priorities for the digital store as its catalogue kept growing.',
                'Kept the transaction path short across game top ups, vouchers, e-books, and social media services.',
            ],
            id: [
                'Mengelola prioritas fitur digital store ini seiring katalognya terus bertambah.',
                'Menjaga alur transaksi tetap pendek untuk top-up game, voucher, e-book, dan layanan media sosial.',
            ],
        },
        tags: ['Roadmap', 'Transaction Flow', 'Backlog'],
        image: gamesTwenti,
        demo: 'https://games.twenti.studio',
        code: null,
        status: null,
    },
    {
        id: 'mita',
        name: 'MiTa',
        kind: { en: 'Micro Task Platform', id: 'Micro Task Platform' },
        context: 'Twenti Studio',
        role: {
            en: 'Product Validation & Development',
            id: 'Product Validation & Development',
        },
        scope: 'managed',
        featured: false,
        categories: ['produk'],
        desc: {
            en: 'A micro tasking platform that hands short tasks to users for a set reward. I wrote the platform requirements and the rules between task giver and task doer, and steered its development from the product side.',
            id: 'Platform mikro tasking yang membagikan tugas ringkas ke pengguna dengan imbalan tertentu. Saya menyusun kebutuhan platform dan aturan main antara pemberi tugas dan pengerja, serta mengawal pengembangannya dari sisi produk.',
        },
        contribution: {
            en: [
                'Defined the platform requirements and the rules governing task giver and task doer.',
                'Validated task completion workflows and reward allocation mechanisms.',
                'Verified platform functionality across usage scenarios and reported workflow issues to the team.',
            ],
            id: [
                'Menyusun kebutuhan platform dan aturan main antara pemberi tugas dan pengerja.',
                'Memvalidasi alur penyelesaian tugas dan mekanisme pembagian imbalan.',
                'Memverifikasi fungsi platform di berbagai skenario penggunaan dan melaporkan masalah alur kerja ke tim.',
            ],
        },
        tags: ['Requirement', 'Product Ops'],
        image: mita,
        demo: 'https://mita.twenti.studio',
        code: null,
        status: { en: 'In development', id: 'Dalam pengembangan' },
    },
    {
        id: 'simaggot',
        name: 'Simaggot Balkot',
        kind: {
            en: 'Waste Management System',
            id: 'Waste Management System',
        },
        context: {
            en: 'Balikpapan Kota District',
            id: 'Kecamatan Balikpapan Kota',
        },
        role: { en: 'Quality Validation', id: 'Quality Validation' },
        scope: 'qa',
        featured: false,
        categories: ['qa'],
        desc: {
            en: 'A system digitising maggot farming operations, pulling field data collection, officer coordination, asset records, and residents’ waste savings into one place. I tested the data collection flow and the resident deposit calculations, making sure the numbers the system produced matched the field data.',
            id: 'Sistem digitalisasi operasional budidaya maggot yang menyatukan pendataan lapangan, koordinasi petugas, pencatatan aset, dan tabungan sampah warga. Saya menguji alur pendataan dan perhitungan setoran warga, memastikan angka yang dihitung sistem cocok dengan data lapangan.',
        },
        contribution: {
            en: [
                'Tested the field data collection flow across officer coordination and asset records.',
                'Verified resident deposit calculations against the actual field data.',
            ],
            id: [
                'Menguji alur pendataan lapangan yang mencakup koordinasi petugas dan pencatatan aset.',
                'Memverifikasi perhitungan setoran warga terhadap data lapangan yang sebenarnya.',
            ],
        },
        tags: ['Functional Testing', 'Data Validation'],
        image: simaggot,
        demo: 'https://simaggotbalkot.com',
        code: null,
        status: null,
    },
    // Dinonaktifkan. Kalau dihidupkan lagi, importnya juga harus dikembalikan:
    // import klirlogistik from '../assets/png/products/klirlogistik.png'
    // {
    //     id: 'klirlogistik',
    //     name: 'KlirLogistik',
    //     kind: { en: 'B2B Logistics', id: 'B2B Logistics' },
    //     context: { en: 'Client project', id: 'Proyek klien' },
    //     role: { en: 'Quality Validation', id: 'Quality Validation' },
    //     scope: 'qa',
    //     featured: false,
    //     categories: ['qa'],
    //     desc: {
    //         en: 'A subscription based B2B logistics and freight service for businesses that ship regularly. Because the model is a subscription, an error in one cycle repeats every month, so I traced the edge cases around cycle renewal before the client started using it.',
    //         id: 'Layanan logistik dan ekspedisi B2B berbasis langganan untuk bisnis yang mengirim rutin. Karena modelnya langganan, kesalahan pada satu siklus akan berulang tiap bulan, jadi saya menelusuri kasus tepi pada perpanjangan siklus sebelum sistem dipakai klien.',
    //     },
    //     tags: ['Regression Testing', 'Bug Reporting'],
    //     image: klirlogistik,
    //     imageFit: 'contain',
    //     demo: null,
    //     code: null,
    //     status: null,
    // },
    {
        id: 'bemfsti',
        name: 'BEM FSTI ITK',
        kind: {
            en: 'Organisation Platform',
            id: 'Platform Organisasi',
        },
        context: 'BEM FSTI ITK',
        role: { en: 'Quality Validation', id: 'Quality Validation' },
        scope: 'qa',
        featured: false,
        categories: ['qa', 'organisasi'],
        desc: {
            en: 'The official BEM FSTI ITK platform, bringing event schedules, work programmes, documentation, and the student feedback channel into a single site. I tested the feedback channel and the work programme management module before handover.',
            id: 'Platform resmi BEM FSTI ITK yang menyatukan agenda kegiatan, program kerja, dokumentasi, dan kanal aspirasi mahasiswa dalam satu situs. Saya menguji kanal aspirasi dan modul manajemen program kerjanya sebelum diserahkan.',
        },
        contribution: {
            en: [
                'Tested the student feedback channel before handover.',
                'Verified the work programme management module against expected behaviour.',
            ],
            id: [
                'Menguji kanal aspirasi mahasiswa sebelum diserahkan.',
                'Memverifikasi modul manajemen program kerja sesuai perilaku yang diharapkan.',
            ],
        },
        tags: ['UAT', 'Content QA'],
        image: bemfsti,
        imageFit: 'contain',
        demo: 'https://bemfsti.org',
        code: null,
        status: null,
    },
    {
        id: 'pjli',
        name: 'Penerus Jaga Laut Indonesia',
        kind: {
            en: 'Organisation Website',
            id: 'Website Organisasi',
        },
        context: 'PJLI Foundation',
        role: { en: 'Quality Validation', id: 'Quality Validation' },
        scope: null,
        featured: true,
        categories: ['qa', 'organisasi'],
        desc: {
            en: 'Supported the information design, content structure, and operational requirements of a website introducing the foundation’s marine protection programmes and activities. I verified the site’s functions against stakeholder needs, validated the content management and publishing flow, and tested navigation and usability before release.',
            id: 'Mendukung perancangan informasi, struktur konten, dan kebutuhan operasional website untuk memperkenalkan program penjagaan laut dan aktivitas organisasi. Saya memverifikasi fungsi situs terhadap kebutuhan stakeholder, memvalidasi alur pengelolaan dan publikasi konten, serta menguji navigasi dan usability sebelum situs dirilis.',
        },
        contribution: {
            en: [
                'Verified website functionality against stakeholder requirements and project specifications.',
                'Validated content management workflows and publication processes.',
                'Evaluated navigation, accessibility, and usability across user scenarios.',
                'Communicated functional inconsistencies during development and supported quality validation prior to deployment.',
            ],
            id: [
                'Memverifikasi fungsi website terhadap kebutuhan stakeholder dan spesifikasi proyek.',
                'Memvalidasi alur pengelolaan konten dan proses publikasi.',
                'Mengevaluasi navigasi, aksesibilitas, dan usability di berbagai skenario pengguna.',
                'Mengomunikasikan ketidaksesuaian fungsional selama pengembangan dan mendukung validasi kualitas sebelum rilis.',
            ],
        },
        tags: ['Information Architecture', 'Content Planning', 'Web QA'],
        image: pjli,
        imageFit: 'contain',
        demo: 'https://pjlifoundation.org',
        code: null,
        status: null,
    },
]
