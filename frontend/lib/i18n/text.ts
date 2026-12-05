import type { DisplayStatus } from "@/lib/audit";

export type Language = "id" | "en";

export const LANGUAGES: readonly Language[] = ["id", "en"];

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
    fallback: "Mode Demo - data cadangan",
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
    steps: [
      { number: "01", title: "Pengajuan", description: "Data calon penerima bantuan dimasukkan ke dalam sistem secara aman." },
      { number: "02", title: "Verifikasi Cerdas", description: "Sistem AI membantu menilai kelayakan data, hasilnya tetap bisa ditinjau ulang oleh verifier manusia." },
      { number: "03", title: "Persetujuan", description: "Jika layak, pengajuan disetujui dan dicatat permanen dalam sistem." },
      { number: "04", title: "Masa Sanggah", description: "Masyarakat diberi waktu 24 jam untuk melapor jika ada penerima yang fiktif atau salah sasaran." },
      { number: "05", title: "Dana Cair", description: "Bantuan ditransfer langsung ke dompet digital penerima, tanpa perantara." },
    ],
    benefitsHeading: "Keunggulan Sistem Ini",
    benefits: [
      { title: "Transparan Sejak Dirancang", description: "Setiap langkah dicatat on-chain. Catatan yang sudah tersimpan tidak bisa dihapus atau diubah diam-diam." },
      { title: "Identitas Terlindungi", description: "Nama penerima ditampilkan tersamar (seperti di cek bansos resmi), dan setiap penerima dikenali di rantai lewat ID Hash, bukan NIK langsung." },
      { title: "Langsung ke Penerima", description: "Dana tidak mengendap di pihak ketiga. Sistem mentransfer dana digital langsung ke akun (wallet) penerima." },
      { title: "Jejak Terbuka (Audit Trail)", description: "Siapa pun, termasuk masyarakat dan pemerintah, bisa memantau status bantuan secara real-time." },
    ],
  },

  dashboard: {
    title: "Audit Pencairan Bansos",
    intro:
      "Setiap pencairan bantuan sosial tercatat di blockchain dan bisa diperiksa siapa pun. Nama penerima disamarkan. Klik satu baris untuk melihat detailnya.",
    wrongNetworkLead: (chainId: number) => `Dompet terhubung ke jaringan yang salah (Chain ID: ${chainId}). BanSOSChain beroperasi di `,
    wrongNetworkChain: "BNB Chain Testnet (Chain ID 97)",
    fallbackBanner: "Data langsung belum bisa dimuat. Tabel di bawah menampilkan data cadangan, bukan data real-time.",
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
    amount: "Jumlah",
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
    connectToDisburse: "Connect wallet dulu untuk mencairkan dana.",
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
    connectFirst: "Connect wallet dulu untuk mengajukan sanggahan.",
    switchToObject: "Pindah ke BSC Testnet untuk Sanggah",
    submitted: "Sanggahan Terkirim ✓",
    submit: "Kirim Sanggahan",
    failed: "Gagal Mengajukan Sanggahan",
  },

  admin: {
    title: "Panel Admin",
    back: "← Dashboard",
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
    select: "pilih →",
    newStatus: "Status baru",
    verified: "Verified",
    rejected: "Rejected",
    suspended: "Suspended",
    updateButton: "Perbarui status",
    updated: "Diperbarui ✓",
    checking: "Memeriksa akses…",
    notVerifier: "Wallet ini bukan verifier terdaftar.",
    connect: "Connect wallet verifier untuk membuka panel admin.",
    wrongNetwork: "Pindah ke BSC Testnet dulu.",
    activeProgram: "Program aktif",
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
    fallback: "Demo Mode - backup data",
  },

  about: {
    kicker: "Hackathon Prototype",
    title: "About BanSOSChain",
    aboutHeading: "About the prototype",
    intro:
      "BanSOSChain is a public audit trail for social aid in Indonesia. Every step, from application to disbursement, is recorded on-chain and can be checked by anyone, so misuse is harder to hide.",
    simulatedNotice: "The data currently shown is simulated for the hackathon, not official government data.",
    stepsHeading: "How BanSOSChain Works",
    steps: [
      { number: "01", title: "Registration", description: "Beneficiary data is securely registered into the system." },
      { number: "02", title: "Smart Verification", description: "An AI system helps assess eligibility, with results a human verifier can still review." },
      { number: "03", title: "Approval", description: "If eligible, the application is approved and permanently recorded." },
      { number: "04", title: "Public Review", description: "The public is given a 24-hour window to report any fictitious or ineligible recipients." },
      { number: "05", title: "Disbursement", description: "Funds are transferred directly to the recipient's digital wallet, with no middlemen." },
    ],
    benefitsHeading: "Key Benefits",
    benefits: [
      { title: "Transparent by Design", description: "Every step is recorded on-chain. Recorded entries cannot be deleted or quietly altered." },
      { title: "Identity Protection", description: "Recipient names are shown masked (like the official aid-checking portal), and each recipient is identified on-chain by an ID Hash, not by their national ID (NIK)." },
      { title: "Direct to Recipient", description: "Funds do not sit with third parties. The system transfers digital funds directly to the recipient's account (wallet)." },
      { title: "Open Audit Trail", description: "Anyone, including the public and government, can monitor the assistance status in real-time." },
    ],
  },

  dashboard: {
    title: "Social Aid Disbursement Audit",
    intro:
      "Every social aid disbursement is recorded on the blockchain and can be checked by anyone. Recipient names are masked. Click a row to see its details.",
    wrongNetworkLead: (chainId) => `Wallet is connected to the wrong network (Chain ID: ${chainId}). BanSOSChain operates on `,
    wrongNetworkChain: "BNB Chain Testnet (Chain ID 97)",
    fallbackBanner: "Live data cannot be loaded right now. The table below shows backup data, not real-time data.",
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
    amount: "Amount",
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
    connectToDisburse: "Connect a wallet first to disburse funds.",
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
    connectFirst: "Connect a wallet first to submit an objection.",
    switchToObject: "Switch to BSC Testnet to Object",
    submitted: "Objection Submitted ✓",
    submit: "Submit Objection",
    failed: "Objection Failed",
  },

  admin: {
    title: "Admin Panel",
    back: "← Dashboard",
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
    select: "select →",
    newStatus: "New status",
    verified: "Verified",
    rejected: "Rejected",
    suspended: "Suspended",
    updateButton: "Update status",
    updated: "Updated ✓",
    checking: "Checking access…",
    notVerifier: "This wallet is not a registered verifier.",
    connect: "Connect a verifier wallet to open the admin panel.",
    wrongNetwork: "Switch to BSC Testnet first.",
    activeProgram: "Active program",
  },
};

export const text: Record<Language, Text> = { id, en };
