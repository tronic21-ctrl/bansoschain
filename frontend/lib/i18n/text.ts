import type { DisplayStatus } from "@/lib/audit";

export type Language = "id" | "en";

export const LANGUAGES: readonly Language[] = ["id", "en"];

/** Locale for dates and numbers on the landing page. */
export const LOCALE: Record<Language, string> = { id: "id-ID", en: "en-GB" };

export type ContractErrorKey =
  | "userRejected"
  | "insufficientFunds"
  | "stillInObjectionWindow"
  | "notEligible"
  | "programInactive"
  | "alreadyClaimed"
  | "capExceeded"
  | "amountOverLimit"
  | "notYetTime"
  | "notApproved"
  | "notVerifier"
  | "alreadyRegistered"
  | "beneficiaryNotFound";

const id = {
  common: {
    connect: "Connect Wallet",
    close: "Tutup",
    loading: "Memuat",
    switching: "Memindahkan…",
    switchToBsc: "Pindah ke BSC Testnet",
    confirmInWallet: "Konfirmasi di wallet…",
    sending: "Mengirim…",
    copy: (what: string) => `Salin ${what}`,
    copied: "Disalin",
    copyFailed: "Gagal menyalin",
    viewOnBscScan: "Lihat di BscScan",
    verifyOnBscScan: "Verifikasi di BscScan",
  },

  status: {
    menunggu_verifikasi: "Menunggu Verifikasi",
    ditolak: "Ditolak",
    disuspend: "Disuspend",
    disetujui_masa_sanggah: "Disetujui - Masa Sanggah",
    siap_cair: "Siap Dicairkan",
    dicairkan: "Dicairkan",
  } satisfies Record<DisplayStatus, string>,

  /** Shorter pill labels for narrow table cells; statuses not listed use the full label. */
  statusShort: {
    menunggu_verifikasi: "Menunggu",
    disetujui_masa_sanggah: "Masa sanggah",
    siap_cair: "Siap cair",
  } satisfies Partial<Record<DisplayStatus, string>>,

  // Labels inside the proof text file; Indonesian is the source, so no mapping.
  proofLabels: {} as Record<string, string>,

  errors: {
    userRejected: "Transaksi dibatalkan di dompet (User rejected).",
    insufficientFunds: "Saldo tBNB di dompet tidak mencukupi untuk gas fee.",
    stillInObjectionWindow: "Belum bisa dicairkan - masih dalam masa sanggah 24 jam sejak disetujui.",
    notEligible: "Penerima ini berstatus tidak eligible (kemungkinan disuspend atau ditolak) - dana tidak bisa dicairkan.",
    programInactive: "Program bansos ini sudah tidak aktif.",
    alreadyClaimed: "Dana untuk penerima ini sudah pernah dicairkan sebelumnya.",
    capExceeded: "Batas total dana program ini sudah terlampaui.",
    amountOverLimit: "Nominal pencairan melebihi batas maksimum per transaksi.",
    notYetTime: "Belum waktunya untuk pencairan periode ini.",
    notApproved: "Pencairan ini belum disetujui verifier.",
    notVerifier: "Wallet ini bukan verifier terdaftar.",
    alreadyRegistered: "ID Hash ini sudah terdaftar sebelumnya.",
    beneficiaryNotFound: "ID Hash ini belum pernah diajukan.",
  } satisfies Record<ContractErrorKey, string>,

  header: {
    adminLink: "Panel Admin →",
    menu: "Menu",
    language: "Bahasa",
    about: "Tentang prototype",
    prototype: "Prototype",
    live: "Live",
    fallback: (date: string) => `Snapshot on-chain per ${date}`,
  },

  about: {
    kicker: "Prototype Hackathon",
    title: "Tentang BanSOSChain",
    aboutHeading: "Tentang prototype",
    intro:
      "BanSOSChain adalah jejak audit publik untuk bantuan sosial di Indonesia. Setiap tahap, dari pengajuan hingga pencairan, dicatat on-chain dan bisa diperiksa siapa saja, sehingga penyimpangan lebih sulit disembunyikan.",
    simulatedNotice:
      "Data yang ditampilkan saat ini hanyalah data simulasi untuk keperluan lomba (hackathon), bukan data resmi pemerintah.",
    stepsHeading: "Cara Kerja BanSOSChain",
    benefitsHeading: "Keunggulan Sistem Ini",
    benefits: [
      { title: "Transparan Sejak Dirancang", description: "Setiap langkah dicatat on-chain. Catatan yang sudah tersimpan tidak bisa dihapus atau diubah diam-diam." },
      { title: "Identitas Terlindungi", description: "Nama penerima ditampilkan tersamar (seperti di cek bansos resmi), dan setiap penerima dikenali di rantai lewat ID Hash, bukan NIK langsung." },
      { title: "Langsung ke Penerima", description: "Saat dicairkan, kontrak mengirim dana langsung ke wallet penerima yang tercatat, dan tidak ada yang bisa mengalihkannya ke wallet lain." },
      { title: "Jejak Terbuka (Audit Trail)", description: "Siapa pun bisa memeriksa setiap langkah di BscScan, kapan saja, tanpa perlu akun." },
    ],
  },

  dashboard: {
    kicker: "Jejak audit publik",
    title: "Audit Pencairan Bansos",
    selectPrompt: "Pilih satu baris di tabel untuk melihat detail, bukti, dan aksinya.",
    intro:
      "Setiap pencairan bantuan sosial tercatat di blockchain dan bisa diperiksa siapa pun. Nama penerima disamarkan. Klik satu baris untuk melihat detailnya.",
    wrongNetworkLead: (chainId: number) => `Dompet terhubung ke jaringan yang salah (Chain ID: ${chainId}). BanSOSChain beroperasi di `,
    wrongNetworkChain: "BNB Chain Testnet (Chain ID 97)",
    fallbackBanner: (date: string, block: number) =>
      `Snapshot data on-chain per ${date} (blok ${block}). Indexer sedang offline, jadi data sesudah tanggal itu belum tampil.`,
    loadingData: "Memuat data…",
    loadFailed: "Gagal memuat data.",
    submitted: "Diajukan",
    approved: "Disetujui",
    disbursed: "Dana Cair",
    program: "Program",
    programInactive: " (nonaktif)",
    searchPlaceholder: "Cari ID hash atau status…",
    recipient: "Penerima",
    status: "Status",
    amount: "Jumlah (mDANA)",
    empty: "Belum ada pengajuan.",
    noMatches: "Tidak ada hasil yang cocok.",
    viewRowDetails: (shortHash: string) => `Lihat detail pengajuan ${shortHash}`,
    objectionBadge: { one: "sanggahan", other: "sanggahan" },
    verifyHeading: "Verifikasi di blockchain",
    verifyBody: "Kedua kontrak terverifikasi di BscScan Testnet, jadi kode dan riwayat transaksinya bisa dibaca langsung.",
  },

  detail: {
    title: "Detail Pengajuan",
    applicationData: "Data Pengajuan",
    submitted: "Diajukan",
    approved: "Disetujui",
    disbursed: "Dana Cair",
    objection: "Sanggahan",
    by: "Oleh",
    suspended: "Disuspend",
    restored: "Dipulihkan",
    actions: "Aksi",
    connectToDisburse:
      "Hubungkan wallet dulu. Siapa pun boleh memicu pencairan, dan dananya tetap masuk ke wallet penerima yang tercatat.",
    cannotDisburseBecause: {
      menunggu_verifikasi: "Belum disetujui, jadi belum bisa dicairkan.",
      disetujui_masa_sanggah: "Masih dalam masa sanggah 24 jam sejak disetujui.",
      disuspend: "Penerima sedang disuspend oleh verifier.",
      noProgram: "Pengajuan ini belum terhubung ke program.",
    },
    disbursedOn: (date: string | null) => (date ? `Dana dicairkan ${date}` : "Dana sudah dicairkan"),
    rejectedFinal: "Pengajuan ditolak. Tidak ada dana yang dicairkan.",
    switchToDisburse: "Pindah ke BSC Testnet untuk Cairkan Dana",
    processing: "Memproses…",
    disbursedDone: "Dana Cair ✓",
    disburse: "Cairkan Dana",
    cannotDisburse: "Tidak Bisa Dicairkan",
    disburseFailed: "Gagal Mencairkan Dana",
  },

  dispute: {
    label: "Ajukan Sanggahan",
    placeholder: "Jelaskan kecurigaan Anda soal pengajuan ini…",
    connectFirst: "Hubungkan wallet dulu. Sanggahan dikirim sebagai transaksi dari wallet Anda dan tercatat on-chain.",
    needReason: "Tulis alasan sanggahan dulu.",
    notApproved: "Sanggahan baru bisa diajukan setelah pengajuan disetujui.",
    switchToObject: "Pindah ke BSC Testnet untuk Sanggah",
    submitted: "Sanggahan Terkirim ✓",
    submit: "Kirim Sanggahan",
    failed: "Gagal Mengajukan Sanggahan",
  },

  meta: {
    homeTitle: "BanSOSChain | Setiap rupiah bansos, tercatat",
    homeDescription:
      "Jejak audit publik untuk pencairan bantuan sosial. Setiap tahap, dari pengajuan sampai dana cair, tercatat di blockchain dan bisa diperiksa siapa saja. Prototipe di BSC Testnet.",
    auditTitle: "Audit pencairan | BanSOSChain",
    adminTitle: "Panel admin | BanSOSChain",
  },

  nav: {
    home: "BanSOSChain, ke beranda",
    skipToContent: "Langsung ke konten",
    mainNav: "Navigasi utama",
    howItWorks: "Cara kerja",
    audit: "Audit",
    contracts: "Kontrak",
    openAudit: "Buka audit",
    more: "Lainnya",
    menu: "Menu",
    closeMenu: "Tutup menu",
    language: "Bahasa",
    theme: "Tema",
    themeToDark: "Ganti ke tema gelap",
    themeToLight: "Ganti ke tema terang",
  },

  // Shared by the landing cards and the About dialog, so both tell the same story.
  howItWorks: {
    kicker: "Cara kerja",
    title: "Empat langkah, semuanya tercatat.",
    seeInAudit: "Lihat di audit",
    steps: [
      {
        number: "01",
        title: "Diajukan",
        description: "Pengajuan masuk ke kontrak BeneficiaryRegistry. Penerima dikenali lewat ID hash, bukan NIK.",
      },
      {
        number: "02",
        title: "Dicek AI",
        description:
          "Model AI menilai pengajuan, dan keputusannya langsung ditulis on-chain tanpa persetujuan manusia lebih dulu. Ini keterbatasan yang kami akui. Pengamannya ada sesudahnya: masa sanggah 24 jam, sanggahan dari siapa pun, dan suspend oleh verifier sebelum dana cair.",
      },
      {
        number: "03",
        title: "Masa sanggah 24 jam",
        description:
          "Dana terkunci 24 jam setelah disetujui. Siapa pun bisa mengajukan sanggahan, dan sanggahan itu tercatat on-chain. Sanggahan tidak menghentikan pencairan dengan sendirinya: verifier yang menilai, dan bisa men-suspend penerima sebelum dana cair.",
      },
      {
        number: "04",
        title: "Dicairkan",
        description:
          "Dana dikirim ke wallet penerima yang tercatat. Siapa pun boleh memicu pencairan, tapi tujuannya tidak bisa dibelokkan.",
      },
    ],
  },

  landing: {
    hero: {
      kicker: "Prototipe di BSC Testnet",
      titleLines: ["Setiap rupiah", "bansos,", "tercatat."],
      body: "BanSOSChain mencatat pencairan bantuan sosial di blockchain publik, dari pengajuan sampai dana cair. Siapa pun bisa memeriksanya, tanpa izin dan tanpa akun.",
      secondary: "Lihat cara kerjanya",
    },
    receipt: {
      label: "Bukti pencairan",
      caption: "Satu pencairan, apa adanya dari data audit.",
      sourceLive: "Live dari indexer",
      sourceFallback: (date: string) => `Snapshot on-chain per ${date}`,
      recipient: "Penerima (ID hash)",
      program: "Program",
      submitted: "Diajukan",
      approved: "Disetujui AI",
      objectionWindow: "Masa sanggah",
      objectionWindowValue: "24 jam",
      suspended: "Disuspend",
      restored: "Dipulihkan",
      disbursed: "Dana cair",
      objections: "Sanggahan",
      amount: "Jumlah",
      tokenNote: "mDANA adalah token uji, tanpa nilai uang.",
      viewTx: "Lihat transaksi di BscScan",
      noTx: "Hash transaksi tidak tersedia.",
      empty: "Belum ada pencairan yang tercatat.",
      loading: "Memuat bukti pencairan…",
      seeAll: "Lihat semua pencairan",
    },
    stats: {
      heading: "Dalam angka",
      items: [
        {
          prefix: "Rp",
          value: 9.7,
          decimals: 1,
          unit: "miliar",
          label: "Nilai program bansos daerah 2023 di Maluku Tengah yang sedang diselidiki kejaksaan. Kerugian negara belum dihitung.",
          source: "Sumber: Kompas, Juni 2026",
        },
        { prefix: "", value: 24, decimals: 0, unit: "jam", label: "Masa sanggah setelah persetujuan, sebelum dana bisa dicairkan.", source: "" },
        { prefix: "", value: 2, decimals: 0, unit: "kontrak", label: "Terverifikasi di BscScan Testnet. 22 tes, coverage cabang 100%.", source: "" },
      ],
    },
    positioning: {
      kicker: "Posisinya",
      statement: "BanSOSChain tidak menggantikan DTSEN.",
      body: "Siapa yang berhak menerima bansos tetap ditentukan seperti sekarang, lewat DTSEN (Data Tunggal Sosial Ekonomi Nasional) dan dinas sosial. BanSOSChain mulai bekerja sesudahnya: mencatat apa yang terjadi pada setiap pengajuan sampai dana diterima, supaya klaim \"sudah disalurkan\" bisa dibuktikan, bukan sekadar dipercaya.",
      stages: [
        { tag: "Tahap 1", where: "Di luar sistem", title: "Kelayakan", body: "DTSEN dan dinas sosial menentukan siapa yang berhak." },
        { tag: "Tahap 2", where: "Di BanSOSChain", title: "Pencairan", body: "Pengajuan dicek, bisa disanggah, lalu dicairkan. Setiap langkah tercatat on-chain." },
      ],
    },
    honest: {
      kicker: "Catatan jujur",
      title: "Ini prototipe, bukan sistem resmi.",
      body: [
        "BanSOSChain berjalan di BSC Testnet. Kedua kontraknya nyata dan terverifikasi, dan keputusan AI serta masa sanggah benar-benar terjadi on-chain.",
        "Yang disimulasikan: para pemohon (profil sintetis untuk skenario Maluku Tengah) dan tokennya (mDANA, token uji tanpa nilai uang).",
        "Kasus Maluku Tengah dikutip hanya sebagai motivasi. BanSOSChain tidak membuat klaim apa pun tentang kasus itu, dan dugaan tetap dugaan sampai diputus pengadilan.",
      ],
      limitations: "Baca keterbatasan yang diketahui",
    },
    contracts: {
      kicker: "Kontrak",
      title: "Periksa sendiri di BscScan.",
      body: "Kedua kontrak terverifikasi di BscScan Testnet, jadi kode dan riwayat transaksinya bisa dibaca langsung.",
      registry: "Daftar penerima dan statusnya.",
      pool: "Program, masa sanggah, dan pencairan dana.",
    },
    footer: {
      tagline: "Jejak audit publik untuk pencairan bansos.",
      github: "Kode sumber di GitHub",
      demoVideo: "Video demo",
      builtFor: "Dibuat untuk Indonesia Web3 Hackathon 2026.",
    },
  },

  admin: {
    kicker: "Khusus verifier",
    title: "Panel Admin",
    intro:
      "Untuk wallet yang tercatat sebagai verifier di kontrak BeneficiaryRegistry. Setiap aksi di sini dikirim sebagai transaksi on-chain dan tercatat permanen.",
    connectTitle: "Hubungkan wallet verifier",
    connect: "Panel ini hanya terbuka untuk wallet verifier. Hubungkan wallet untuk memeriksa aksesnya.",
    wrongNetworkTitle: "Jaringan belum sesuai",
    wrongNetwork: "Wallet terhubung ke jaringan lain. Pindah ke BSC Testnet dulu.",
    checking: "Memeriksa akses…",
    notVerifier: "Wallet ini bukan verifier terdaftar.",
    notVerifierBody: (address: string) =>
      `${address} tidak tercatat sebagai verifier di kontrak BeneficiaryRegistry. Halaman audit tetap terbuka untuk siapa pun.`,
    toAudit: "Buka halaman audit",
    programs: "Program",
    programsHint: "Daftar program diambil dari data indexer; status aktif dan dana terpakai dibaca langsung dari kontrak.",
    noPrograms: "Belum ada program di data.",
    register: "Ajukan penerima baru",
    idHash: "ID Hash (bytes32)",
    manualHash: "Dihitung manual - belum ada standar hashing NIK di sistem.",
    wallet: "Alamat wallet penerima",
    type: "Tipe",
    individual: "Individual",
    group: "Group",
    metadata: "Metadata URI",
    submit: "Ajukan penerima",
    registered: "Terdaftar ✓",
    update: "Perbarui status penerima",
    pending: "Menunggu verifikasi",
    select: "Pilih",
    currentStatus: "Status sekarang",
    newStatus: "Status baru",
    statusNames: ["Pending", "Verified", "Rejected", "Suspended"] as const,
    statusHints: {
      verified: "Eligible. Pencairan tetap butuh persetujuan program dan masa sanggah 24 jam.",
      rejected: "Tidak eligible. Pencairan diblokir.",
      suspended: "Pencairan diblokir sampai status dikembalikan ke Verified.",
    },
    updateButton: "Perbarui status",
    updated: "Diperbarui ✓",
    reasons: {
      needIdHash: "Isi ID hash dulu.",
      badIdHash: "ID hash harus 0x diikuti 64 karakter heksadesimal.",
      checkingId: "Memeriksa ID hash di kontrak…",
      alreadyRegistered: "ID hash ini sudah terdaftar di kontrak.",
      notFound: "ID hash ini belum terdaftar di kontrak.",
      needWallet: "Isi alamat wallet penerima.",
      badWallet: "Alamat wallet tidak valid.",
      needMetadata: "Isi metadata URI.",
      sameStatus: (status: string) => `Penerima ini sudah berstatus ${status}.`,
    },
    txRecorded: "Transaksi tercatat.",
    registerFailed: "Gagal mengajukan penerima",
    updateFailed: "Gagal memperbarui status",
  },
};

export type Text = typeof id;

const en: Text = {
  common: {
    connect: "Connect Wallet",
    close: "Close",
    loading: "Loading",
    switching: "Switching…",
    switchToBsc: "Switch to BSC Testnet",
    confirmInWallet: "Confirm in wallet…",
    sending: "Sending…",
    copy: (what) => `Copy ${what}`,
    copied: "Copied",
    copyFailed: "Copy failed",
    viewOnBscScan: "View on BscScan",
    verifyOnBscScan: "Verify on BscScan",
  },

  status: {
    menunggu_verifikasi: "Pending Verification",
    ditolak: "Rejected",
    disuspend: "Suspended",
    disetujui_masa_sanggah: "Approved",
    siap_cair: "Ready for Disbursement",
    dicairkan: "Disbursed",
  },

  statusShort: {
    menunggu_verifikasi: "Pending",
    disetujui_masa_sanggah: "Approved",
    siap_cair: "Ready to pay",
  },

  proofLabels: {
    Nama: "Name",
    Domisili: "Residence",
    "Alasan pengajuan": "Application reason",
  },

  errors: {
    userRejected: "Transaction was cancelled in your wallet.",
    insufficientFunds: "Not enough tBNB in your wallet to pay the gas fee.",
    stillInObjectionWindow: "Cannot disburse yet - the 24-hour objection window since approval is still open.",
    notEligible: "This recipient is not eligible (likely suspended or rejected) - funds cannot be disbursed.",
    programInactive: "This aid program is no longer active.",
    alreadyClaimed: "Funds for this recipient have already been disbursed.",
    capExceeded: "This program's total funding cap has been exceeded.",
    amountOverLimit: "The disbursement amount exceeds the maximum per transaction.",
    notYetTime: "It is not yet time for this period's disbursement.",
    notApproved: "This disbursement has not been approved by a verifier yet.",
    notVerifier: "This wallet is not a registered verifier.",
    alreadyRegistered: "This ID Hash is already registered.",
    beneficiaryNotFound: "This ID Hash has not been submitted before.",
  },

  header: {
    adminLink: "Admin Panel →",
    menu: "Menu",
    language: "Language",
    about: "About prototype",
    prototype: "Prototype",
    live: "Live",
    fallback: (date) => `On-chain snapshot, ${date}`,
  },

  about: {
    kicker: "Hackathon Prototype",
    title: "About BanSOSChain",
    aboutHeading: "About the prototype",
    intro:
      "BanSOSChain is a public audit trail for social aid in Indonesia. Every step, from application to disbursement, is recorded on-chain and can be checked by anyone, so misuse is harder to hide.",
    simulatedNotice: "The data currently shown is simulated for the hackathon, not official government data.",
    stepsHeading: "How BanSOSChain Works",
    benefitsHeading: "Key Benefits",
    benefits: [
      { title: "Transparent by Design", description: "Every step is recorded on-chain. Recorded entries cannot be deleted or quietly altered." },
      { title: "Identity Protection", description: "Recipient names are shown masked (like the official aid-checking portal), and each recipient is identified on-chain by an ID Hash, not by their national ID (NIK)." },
      { title: "Direct to Recipient", description: "At payout, the contract sends the funds straight to the recipient's wallet on record, and no one can redirect them to another wallet." },
      { title: "Open Audit Trail", description: "Anyone can check every step on BscScan, at any time, without an account." },
    ],
  },

  dashboard: {
    kicker: "Public audit trail",
    title: "Social Aid Disbursement Audit",
    selectPrompt: "Select a row in the table to see its details, evidence and actions.",
    intro:
      "Every social aid disbursement is recorded on the blockchain and can be checked by anyone. Recipient names are masked. Click a row to see its details.",
    wrongNetworkLead: (chainId) => `Wallet is connected to the wrong network (Chain ID: ${chainId}). BanSOSChain operates on `,
    wrongNetworkChain: "BNB Chain Testnet (Chain ID 97)",
    fallbackBanner: (date, block) =>
      `On-chain data snapshot as of ${date} (block ${block}). The indexer is offline, so anything after that date is not shown yet.`,
    loadingData: "Loading data…",
    loadFailed: "Failed to load data.",
    submitted: "Submitted",
    approved: "Approved",
    disbursed: "Disbursed",
    program: "Program",
    programInactive: " (inactive)",
    searchPlaceholder: "Search ID hash or status…",
    recipient: "Recipient",
    status: "Status",
    amount: "Amount (mDANA)",
    empty: "No applications yet.",
    noMatches: "No matching results.",
    viewRowDetails: (shortHash) => `View application details ${shortHash}`,
    objectionBadge: { one: "objection", other: "objections" },
    verifyHeading: "Verify on-chain",
    verifyBody: "Both contracts are verified on BscScan Testnet, so their code and transaction history can be read directly.",
  },

  detail: {
    title: "Application Details",
    applicationData: "Application Data",
    submitted: "Submitted",
    approved: "Approved",
    disbursed: "Disbursed",
    objection: "Objection",
    by: "By",
    suspended: "Suspended",
    restored: "Reinstated",
    actions: "Actions",
    connectToDisburse:
      "Connect a wallet first. Anyone can trigger a payout, and the funds still go to the recipient's wallet on record.",
    cannotDisburseBecause: {
      menunggu_verifikasi: "Not approved yet, so it cannot be disbursed.",
      disetujui_masa_sanggah: "Still inside the 24-hour objection window since approval.",
      disuspend: "The recipient is currently suspended by a verifier.",
      noProgram: "This application is not linked to a program yet.",
    },
    disbursedOn: (date) => (date ? `Funds disbursed ${date}` : "Funds already disbursed"),
    rejectedFinal: "Application rejected. No funds were disbursed.",
    switchToDisburse: "Switch to BSC Testnet to Disburse Funds",
    processing: "Processing…",
    disbursedDone: "Funds Disbursed ✓",
    disburse: "Disburse Funds",
    cannotDisburse: "Cannot Disburse",
    disburseFailed: "Disbursement Failed",
  },

  dispute: {
    label: "Submit Objection",
    placeholder: "Explain your concern about this application…",
    connectFirst: "Connect a wallet first. The objection is sent as a transaction from your wallet and recorded on-chain.",
    needReason: "Write the reason for your objection first.",
    notApproved: "An objection can only be filed once the application is approved.",
    switchToObject: "Switch to BSC Testnet to Object",
    submitted: "Objection Submitted ✓",
    submit: "Submit Objection",
    failed: "Objection Failed",
  },

  meta: {
    homeTitle: "BanSOSChain | Every rupiah of social aid, on the record",
    homeDescription:
      "A public audit trail for social aid disbursements. Every step, from application to payout, is recorded on-chain and open to anyone. Prototype on BSC Testnet.",
    auditTitle: "Disbursement audit | BanSOSChain",
    adminTitle: "Admin panel | BanSOSChain",
  },

  nav: {
    home: "BanSOSChain, go to home",
    skipToContent: "Skip to content",
    mainNav: "Main navigation",
    howItWorks: "How it works",
    audit: "Audit",
    contracts: "Contracts",
    openAudit: "Open audit",
    more: "More",
    menu: "Menu",
    closeMenu: "Close menu",
    language: "Language",
    theme: "Theme",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
  },

  howItWorks: {
    kicker: "How it works",
    title: "Four steps, all on the record.",
    seeInAudit: "See it in the audit",
    steps: [
      {
        number: "01",
        title: "Submitted",
        description: "An application enters the BeneficiaryRegistry contract. Recipients are identified by an ID hash, not a national ID number.",
      },
      {
        number: "02",
        title: "Checked by AI",
        description:
          "An AI model assesses the application, and its verdict is written on-chain directly, with no human approval first. That is a limitation we acknowledge. The safeguards come after: a 24-hour objection window, objections from anyone, and a verifier who can suspend the recipient before payout.",
      },
      {
        number: "03",
        title: "24-hour objection window",
        description:
          "Funds stay locked for 24 hours after approval. Anyone can file an objection, and it is recorded on-chain. An objection does not stop the payout by itself: a verifier reviews it and can suspend the recipient before funds move.",
      },
      {
        number: "04",
        title: "Disbursed",
        description:
          "Funds go to the recipient wallet on record. Anyone can trigger the payout, but no one can redirect it.",
      },
    ],
  },

  landing: {
    hero: {
      kicker: "Prototype on BSC Testnet",
      titleLines: ["Every rupiah", "of social aid,", "on the record."],
      body: "BanSOSChain records social aid disbursements on a public blockchain, from application to payout. Anyone can check them, with no permission and no account.",
      secondary: "See how it works",
    },
    receipt: {
      label: "Disbursement receipt",
      caption: "One disbursement, exactly as the audit data shows it.",
      sourceLive: "Live from the indexer",
      sourceFallback: (date) => `On-chain snapshot as of ${date}`,
      recipient: "Recipient (ID hash)",
      program: "Program",
      submitted: "Submitted",
      approved: "Approved by AI",
      objectionWindow: "Objection window",
      objectionWindowValue: "24 hours",
      suspended: "Suspended",
      restored: "Reinstated",
      disbursed: "Disbursed",
      objections: "Objections",
      amount: "Amount",
      tokenNote: "mDANA is a test token with no monetary value.",
      viewTx: "View transaction on BscScan",
      noTx: "Transaction hash not available.",
      empty: "No disbursement has been recorded yet.",
      loading: "Loading disbursement receipt…",
      seeAll: "See all disbursements",
    },
    stats: {
      heading: "By the numbers",
      items: [
        {
          prefix: "IDR ",
          value: 9.7,
          decimals: 1,
          unit: "billion",
          label: "Value of a 2023 regional social aid program in Maluku Tengah now under investigation by prosecutors. State losses have not been calculated yet.",
          source: "Source: Kompas, June 2026",
        },
        { prefix: "", value: 24, decimals: 0, unit: "hours", label: "Objection window after approval, before funds can be paid out.", source: "" },
        { prefix: "", value: 2, decimals: 0, unit: "contracts", label: "Verified on BscScan Testnet. 22 tests, 100% branch coverage.", source: "" },
      ],
    },
    positioning: {
      kicker: "Where it fits",
      statement: "BanSOSChain does not replace DTSEN.",
      body: "Who is entitled to social aid is still decided the way it is today, through DTSEN (Indonesia's national socio-economic registry) and the social affairs offices. BanSOSChain starts after that: it records what happens to each application until the money arrives, so a claim of \"already paid out\" can be proven, not just trusted.",
      stages: [
        { tag: "Stage 1", where: "Outside the system", title: "Eligibility", body: "DTSEN and social affairs offices decide who is entitled." },
        { tag: "Stage 2", where: "On BanSOSChain", title: "Disbursement", body: "Applications are checked, can be objected to, then paid out. Every step is recorded on-chain." },
      ],
    },
    honest: {
      kicker: "An honest note",
      title: "This is a prototype, not an official system.",
      body: [
        "BanSOSChain runs on BSC Testnet. Both contracts are real and verified, and the AI verdicts and objection window really happen on-chain.",
        "What is simulated: the applicants (synthetic profiles for a Maluku Tengah scenario) and the token (mDANA, a test token with no monetary value).",
        "The Maluku Tengah case is cited only as motivation. BanSOSChain makes no claim about that case, and allegations remain allegations until a court decides.",
      ],
      limitations: "Read the known limitations",
    },
    contracts: {
      kicker: "Contracts",
      title: "Check it yourself on BscScan.",
      body: "Both contracts are verified on BscScan Testnet, so their code and transaction history can be read directly.",
      registry: "Recipient registry and status.",
      pool: "Programs, objection window and payouts.",
    },
    footer: {
      tagline: "A public audit trail for social aid disbursements.",
      github: "Source code on GitHub",
      demoVideo: "Demo video",
      builtFor: "Built for Indonesia Web3 Hackathon 2026.",
    },
  },

  admin: {
    kicker: "Verifiers only",
    title: "Admin Panel",
    intro:
      "For wallets registered as a verifier in the BeneficiaryRegistry contract. Every action here is sent as an on-chain transaction and stays on the record.",
    connectTitle: "Connect a verifier wallet",
    connect: "This panel only opens for verifier wallets. Connect a wallet to check its access.",
    wrongNetworkTitle: "Wrong network",
    wrongNetwork: "The wallet is on another network. Switch to BSC Testnet first.",
    checking: "Checking access…",
    notVerifier: "This wallet is not a registered verifier.",
    notVerifierBody: (address) =>
      `${address} is not registered as a verifier in the BeneficiaryRegistry contract. The audit page stays open to everyone.`,
    toAudit: "Open the audit page",
    programs: "Programs",
    programsHint: "The program list comes from the indexer data; active state and funds used are read straight from the contract.",
    noPrograms: "No programs in the data yet.",
    register: "Register new beneficiary",
    idHash: "ID Hash (bytes32)",
    manualHash: "Calculated manually - no NIK hashing standard is defined yet.",
    wallet: "Beneficiary wallet address",
    type: "Type",
    individual: "Individual",
    group: "Group",
    metadata: "Metadata URI",
    submit: "Register beneficiary",
    registered: "Registered ✓",
    update: "Update beneficiary status",
    pending: "Pending verification",
    select: "Select",
    currentStatus: "Current status",
    newStatus: "New status",
    statusNames: ["Pending", "Verified", "Rejected", "Suspended"] as const,
    statusHints: {
      verified: "Eligible. A payout still needs program approval and the 24-hour objection window.",
      rejected: "Not eligible. Payouts are blocked.",
      suspended: "Payouts are blocked until the status is set back to Verified.",
    },
    updateButton: "Update status",
    updated: "Updated ✓",
    reasons: {
      needIdHash: "Enter an ID hash first.",
      badIdHash: "The ID hash must be 0x followed by 64 hex characters.",
      checkingId: "Checking the ID hash on the contract…",
      alreadyRegistered: "This ID hash is already registered on the contract.",
      notFound: "This ID hash is not registered on the contract.",
      needWallet: "Enter the beneficiary wallet address.",
      badWallet: "That wallet address is not valid.",
      needMetadata: "Enter a metadata URI.",
      sameStatus: (status) => `This beneficiary is already ${status}.`,
    },
    txRecorded: "Transaction recorded.",
    registerFailed: "Could not register the beneficiary",
    updateFailed: "Could not update the status",
  },
};

export const text: Record<Language, Text> = { id, en };
