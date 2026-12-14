/* Hamm — finance tracker prototype
   Hamm desktop · Offline-first. No account or server required. */

const STORAGE_KEY = 'nd-hamm-v1';

const CATEGORIES = {
  income: [
    { key: 'iuran', label: 'catDues' },
    { key: 'donasi', label: 'catDonation' },
    { key: 'penjualan', label: 'catSales' },
    { key: 'lain', label: 'catOther' }
  ],
  expense: [
    { key: 'konsumsi', label: 'catFood' },
    { key: 'transport', label: 'catTransport' },
    { key: 'peralatan', label: 'catEquipment' },
    { key: 'operasional', label: 'catOps' },
    { key: 'lain', label: 'catOther' }
  ]
};
const EXPENSE_CATEGORIES = CATEGORIES.expense;
const METHODS = [
  { key: 'tunai', label: 'methodCash' },
  { key: 'transfer', label: 'methodTransfer' },
  { key: 'qris', label: 'methodQris' },
  { key: 'lain', label: 'methodOther' }
];
const VIEWS = ['overview', 'transactions', 'budgets', 'reports'];
const LOCALES = { id: 'id-ID', en: 'en-US' };

const STRINGS = {
  id: {
    navOverview: 'Ringkasan',
    navTransactions: 'Transaksi',
    navBudgets: 'Anggaran',
    navReports: 'Laporan',
    addTransaction: 'Tambah transaksi',
    demoNote: 'Data tersimpan di perangkat ini. Tidak ada data yang dikirim ke server.',
    resetDemo: 'Atur ulang data demo',
    brandLabel: 'Hamm',
    menuBtn: 'Buka navigasi',
    menuClose: 'Tutup navigasi',
    skipToContent: 'Lewati ke konten',
    confirmKicker: 'Hamm / Konfirmasi',
    receiptKicker: 'Hamm / Bukti',
    pageOverview: 'Ringkasan',
    pageTransactions: 'Transaksi',
    pageBudgets: 'Anggaran',
    pageReports: 'Laporan',
    monthGroup: 'Pilih bulan',
    monthPrev: 'Bulan sebelumnya',
    monthNext: 'Bulan berikutnya',
    themeLight: 'Ganti ke tema terang',
    themeDark: 'Ganti ke tema gelap',
    langSwitch: 'Ganti bahasa ke English',
    close: 'Tutup',
    cancel: 'Batal',
    delete: 'Hapus',
    saveTransaction: 'Simpan transaksi',
    saveChanges: 'Simpan perubahan',
    income: 'Pemasukan',
    expense: 'Pengeluaran',
    type: 'Jenis',
    amount: 'Jumlah',
    date: 'Tanggal',
    category: 'Kategori',
    method: 'Metode',
    description: 'Keterangan',
    receipt: 'Bukti',
    optional: '(opsional)',
    receiptHint: 'Gambar disimpan lokal di perangkat ini dan tidak diunggah ke mana pun.',
    removeReceipt: 'Hapus bukti',
    addTitle: 'Tambah transaksi',
    editTitle: 'Ubah transaksi',
    descPlaceholder: 'Misalnya: konsumsi rapat pengurus',
    deleteTitle: 'Hapus transaksi?',
    deleteBody: '“{desc}” akan dihapus dari catatan bulan ini. Tindakan ini tidak bisa dibatalkan.',
    receiptTitle: 'Bukti transaksi',
    resetTitle: 'Atur ulang data demo?',
    resetBody: 'Semua transaksi dan anggaran yang Anda ubah akan diganti dengan data demo awal. Tindakan ini tidak bisa dibatalkan.',
    resetConfirm: 'Atur ulang',
    txSaved: 'Transaksi tersimpan.',
    txUpdated: 'Perubahan tersimpan.',
    txDeleted: 'Transaksi dihapus.',
    demoReset: 'Data demo diatur ulang.',
    budgetSaved: 'Anggaran diperbarui.',
    storageFull: 'Penyimpanan aplikasi penuh. Hapus beberapa bukti atau transaksi lama.',
    summaryCopied: 'Ringkasan disalin.',
    copyFailed: 'Tidak bisa menyalin. Coba pilih teksnya secara manual.',
    receiptError: 'Gambar tidak bisa dibaca. Coba file lain.',
    receiptTooBig: 'Gambar terlalu besar. Pilih gambar di bawah 8 MB.',
    exportDone: 'File CSV disiapkan.',
    searchPlaceholder: 'Cari keterangan, kategori, atau jumlah',
    searchLabel: 'Cari transaksi',
    allTypes: 'Semua jenis',
    allCategories: 'Semua kategori',
    exportCsv: 'Ekspor CSV',
    clearFilters: 'Hapus filter',
    noResults: 'Tidak ada transaksi yang cocok.',
    noResultsBody: 'Coba kata kunci lain atau hapus filter yang sedang aktif.',
    noTransactions: 'Belum ada transaksi bulan ini.',
    noTransactionsBody: 'Mulai dengan mencatat pemasukan atau pengeluaran pertama.',
    tableDate: 'Tanggal',
    tableDescription: 'Keterangan',
    tableCategory: 'Kategori',
    tableMethod: 'Metode',
    tableReceipt: 'Bukti',
    tableAmount: 'Jumlah',
    tableActions: 'Aksi',
    viewReceipt: 'Lihat bukti',
    editTransaction: 'Ubah transaksi',
    deleteTransaction: 'Hapus transaksi',
    totalIncome: 'Pemasukan',
    totalExpense: 'Pengeluaran',
    transactionsCount: '{count} transaksi',
    filteredCount: '{shown} dari {total} transaksi',
    ofMonth: '· {month}',
    overviewSub: 'Ringkasan keuangan untuk {month}.',
    incomeThisMonth: 'Pemasukan',
    expenseThisMonth: 'Pengeluaran',
    netBalance: 'Saldo bersih',
    budgetLeft: 'Sisa anggaran',
    fromPrev: 'dari bulan lalu',
    higherThanPrev: '{amount} lebih tinggi dari bulan lalu',
    lowerThanPrev: '{amount} lebih rendah dari bulan lalu',
    sameAsPrev: 'Sama dengan bulan lalu',
    noPrevData: 'Belum ada data bulan lalu',
    ofBudget: '{used} dari {budget}',
    cashflowTitle: 'Arus kas 6 bulan',
    cashflowSub: 'Pemasukan dan pengeluaran dari bulan ke bulan.',
    lastSixMonths: 'Enam bulan terakhir',
    cashflowAria: 'Arus kas enam bulan terakhir',
    categoryTitle: 'Pengeluaran per kategori',
    categorySub: 'Ke mana uang paling banyak pergi bulan ini.',
    categoryEmpty: 'Belum ada pengeluaran bulan ini.',
    budgetTitle: 'Anggaran',
    budgetSub: 'Realisasi bulan ini dibandingkan anggaran.',
    manageBudgets: 'Kelola anggaran',
    recentTitle: 'Transaksi terbaru',
    recentSub: 'Catatan terakhir yang masuk ke buku kas.',
    viewAll: 'Lihat semua',
    recentEmpty: 'Belum ada transaksi bulan ini.',
    leftAmount: 'Sisa {amount}',
    overAmount: 'Lewat {amount}',
    noBudget: 'Belum diatur',
    budgetsSub: 'Tetapkan batas pengeluaran bulanan untuk tiap kategori. Perubahan langsung tersimpan di perangkat ini.',
    totalBudget: 'Total anggaran',
    spentThisMonth: 'Terpakai bulan ini',
    remainingBudget: 'Sisa anggaran',
    budgetNote: 'Batas kategori yang sama berlaku untuk setiap bulan.',
    budgetInputLabel: 'Anggaran {category}',
    statusSafe: 'Aman',
    statusNear: 'Mendekati batas',
    statusOver: 'Melebihi anggaran',
    reportsSub: 'Ringkasan satu bulan yang siap dibaca, disalin, atau dicetak.',
    monthSummary: 'Ringkasan bulan',
    netThisMonth: 'Saldo bersih bulan ini',
    summaryTransactions: 'Transaksi',
    topCategories: 'Kategori pengeluaran teratas',
    noExpenses: 'Belum ada pengeluaran bulan ini.',
    budgetVsActual: 'Anggaran vs realisasi',
    categoryColumn: 'Kategori',
    budgetColumn: 'Anggaran',
    actualColumn: 'Realisasi',
    differenceColumn: 'Selisih',
    shareColumn: 'Porsi',
    comparisonTitle: 'Dibanding bulan lalu',
    currentMonth: 'Bulan ini',
    previousMonth: 'Bulan lalu',
    Metric: 'Metrik',
    noPrevDataShort: '—',
    exportMonth: 'Ekspor bulan ini',
    copySummary: 'Salin ringkasan',
    printReport: 'Cetak',
    reportNote: 'Angka dihitung dari transaksi yang tersimpan di perangkat ini. Hamm tidak terhubung ke server.',
    summaryTitle: 'Hamm — {month}',
    summaryLineIncome: 'Pemasukan: {value}',
    summaryLineExpense: 'Pengeluaran: {value}',
    summaryLineNet: 'Saldo bersih: {value}',
    summaryLineCount: 'Transaksi: {count}',
    summaryLineTop: 'Pengeluaran terbesar: {category} ({value})',
    catDues: 'Iuran anggota',
    catDonation: 'Donasi',
    catSales: 'Penjualan',
    catOther: 'Lainnya',
    catFood: 'Konsumsi',
    catTransport: 'Transport',
    catEquipment: 'Peralatan',
    catOps: 'Operasional',
    methodCash: 'Tunai',
    methodTransfer: 'Transfer',
    methodQris: 'QRIS',
    methodOther: 'Lainnya',
    seedDues: 'Iuran anggota bulanan',
    seedDonation: 'Donasi kegiatan',
    seedSnacks: 'Konsumsi rapat pengurus',
    seedPrint: 'Cetak materi kegiatan',
    seedTransport: 'Transport pengurus',
    seedEquipment: 'Peralatan kegiatan',
    seedInternet: 'Internet dan listrik',
    seedSales: 'Penjualan merchandise',
    seedVenue: 'Sewa ruang kegiatan',
    seedSoftware: 'Langganan perangkat lunak'
  },
  en: {
    navOverview: 'Overview',
    navTransactions: 'Transactions',
    navBudgets: 'Budgets',
    navReports: 'Reports',
    addTransaction: 'Add transaction',
    demoNote: 'Your data stays on this device. Nothing is sent to a server.',
    resetDemo: 'Reset demo data',
    brandLabel: 'Hamm',
    menuBtn: 'Open navigation',
    menuClose: 'Close navigation',
    skipToContent: 'Skip to content',
    confirmKicker: 'Hamm / Confirm',
    receiptKicker: 'Hamm / Receipt',
    pageOverview: 'Overview',
    pageTransactions: 'Transactions',
    pageBudgets: 'Budgets',
    pageReports: 'Reports',
    monthGroup: 'Choose month',
    monthPrev: 'Previous month',
    monthNext: 'Next month',
    themeLight: 'Switch to light theme',
    themeDark: 'Switch to dark theme',
    langSwitch: 'Switch language to Bahasa Indonesia',
    close: 'Close',
    cancel: 'Cancel',
    delete: 'Delete',
    saveTransaction: 'Save transaction',
    saveChanges: 'Save changes',
    income: 'Income',
    expense: 'Expense',
    type: 'Type',
    amount: 'Amount',
    date: 'Date',
    category: 'Category',
    method: 'Method',
    description: 'Description',
    receipt: 'Receipt',
    optional: '(optional)',
    receiptHint: 'The image stays on this device and is never uploaded.',
    removeReceipt: 'Remove receipt',
    addTitle: 'Add transaction',
    editTitle: 'Edit transaction',
    descPlaceholder: 'For example: board meeting refreshments',
    deleteTitle: 'Delete transaction?',
    deleteBody: '“{desc}” will be removed from this month. This cannot be undone.',
    receiptTitle: 'Transaction receipt',
    resetTitle: 'Reset demo data?',
    resetBody: 'All transactions and budgets you changed will be replaced with the original demo data. This cannot be undone.',
    resetConfirm: 'Reset',
    txSaved: 'Transaction saved.',
    txUpdated: 'Changes saved.',
    txDeleted: 'Transaction deleted.',
    demoReset: 'Demo data reset.',
    budgetSaved: 'Budget updated.',
    storageFull: 'App storage is full. Remove a few receipts or older transactions.',
    summaryCopied: 'Summary copied.',
    copyFailed: 'Could not copy. Try selecting the text manually.',
    receiptError: 'The image could not be read. Try another file.',
    receiptTooBig: 'The image is too large. Choose a file under 8 MB.',
    exportDone: 'CSV file prepared.',
    searchPlaceholder: 'Search description, category, or amount',
    searchLabel: 'Search transactions',
    allTypes: 'All types',
    allCategories: 'All categories',
    exportCsv: 'Export CSV',
    clearFilters: 'Clear filters',
    noResults: 'No transactions match.',
    noResultsBody: 'Try another keyword or clear the active filters.',
    noTransactions: 'No transactions this month.',
    noTransactionsBody: 'Start by recording the first income or expense.',
    tableDate: 'Date',
    tableDescription: 'Description',
    tableCategory: 'Category',
    tableMethod: 'Method',
    tableReceipt: 'Receipt',
    tableAmount: 'Amount',
    tableActions: 'Actions',
    viewReceipt: 'View receipt',
    editTransaction: 'Edit transaction',
    deleteTransaction: 'Delete transaction',
    totalIncome: 'Income',
    totalExpense: 'Expense',
    transactionsCount: '{count} transactions',
    filteredCount: '{shown} of {total} transactions',
    ofMonth: '· {month}',
    overviewSub: 'A financial summary for {month}.',
    incomeThisMonth: 'Income',
    expenseThisMonth: 'Expense',
    netBalance: 'Net balance',
    budgetLeft: 'Budget left',
    fromPrev: 'from last month',
    higherThanPrev: '{amount} higher than last month',
    lowerThanPrev: '{amount} lower than last month',
    sameAsPrev: 'Same as last month',
    noPrevData: 'No data for last month yet',
    ofBudget: '{used} of {budget}',
    cashflowTitle: 'Six-month cashflow',
    cashflowSub: 'Income and expenses month by month.',
    lastSixMonths: 'Last six months',
    cashflowAria: 'Cashflow over the last six months',
    categoryTitle: 'Spending by category',
    categorySub: 'Where the most money went this month.',
    categoryEmpty: 'No expenses this month yet.',
    budgetTitle: 'Budgets',
    budgetSub: 'This month against the plan.',
    manageBudgets: 'Manage budgets',
    recentTitle: 'Recent transactions',
    recentSub: 'The latest entries in the cash book.',
    viewAll: 'View all',
    recentEmpty: 'No transactions this month yet.',
    leftAmount: '{amount} left',
    overAmount: '{amount} over',
    noBudget: 'Not set',
    budgetsSub: 'Set a monthly spending limit for each category. Changes save on this device.',
    totalBudget: 'Total budget',
    spentThisMonth: 'Spent this month',
    remainingBudget: 'Budget left',
    budgetNote: 'The same category limit applies to every month.',
    budgetInputLabel: '{category} budget',
    statusSafe: 'On track',
    statusNear: 'Near limit',
    statusOver: 'Over budget',
    reportsSub: 'A one-month summary ready to read, copy, or print.',
    monthSummary: 'Month summary',
    netThisMonth: 'Net balance this month',
    summaryTransactions: 'Transactions',
    topCategories: 'Top spending categories',
    noExpenses: 'No expenses this month yet.',
    budgetVsActual: 'Budget vs actual',
    categoryColumn: 'Category',
    budgetColumn: 'Budget',
    actualColumn: 'Actual',
    differenceColumn: 'Difference',
    shareColumn: 'Share',
    comparisonTitle: 'Compared with last month',
    currentMonth: 'This month',
    previousMonth: 'Last month',
    Metric: 'Metric',
    noPrevDataShort: '—',
    exportMonth: 'Export this month',
    copySummary: 'Copy summary',
    printReport: 'Print',
    reportNote: 'Numbers are calculated from transactions stored on this device. Hamm is not connected to a server.',
    summaryTitle: 'Hamm — {month}',
    summaryLineIncome: 'Income: {value}',
    summaryLineExpense: 'Expense: {value}',
    summaryLineNet: 'Net balance: {value}',
    summaryLineCount: 'Transactions: {count}',
    summaryLineTop: 'Largest expense: {category} ({value})',
    catDues: 'Member dues',
    catDonation: 'Donation',
    catSales: 'Sales',
    catOther: 'Other',
    catFood: 'Food & drinks',
    catTransport: 'Transport',
    catEquipment: 'Equipment',
    catOps: 'Operations',
    methodCash: 'Cash',
    methodTransfer: 'Transfer',
    methodQris: 'QRIS',
    methodOther: 'Other',
    seedDues: 'Monthly member dues',
    seedDonation: 'Activity donation',
    seedSnacks: 'Board meeting refreshments',
    seedPrint: 'Printed activity materials',
    seedTransport: 'Board transport',
    seedEquipment: 'Activity equipment',
    seedInternet: 'Internet and electricity',
    seedSales: 'Merchandise sales',
    seedVenue: 'Activity room rental',
    seedSoftware: 'Software subscription'
  }
};

const ICONS = {
  income: '<path d="M17 7 7 17M7 9v8h8" />',
  expense: '<path d="M7 17 17 7M17 15V7h-8" />',
  wallet: '<path d="M4 7h14a2 2 0 0 1 2 2v9H4V7Z" /><path d="M4 7V6a2 2 0 0 1 2-2h10M16 12h4" />',
  target: '<circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2.5" />',
  plus: '<path d="M12 5v14M5 12h14" />',
  search: '<circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" />',
  edit: '<path d="m4 20 4.5-1 9-9-3.5-3.5-9 9L4 20Z" /><path d="m12.5 6.5 3.5 3.5" />',
  trash: '<path d="M5 7h14M10 11v6M14 11v6M7 7l1 13h8l1-13M9 7V4h6v3" />',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" /><path d="M9 8h6M9 12h6" />',
  download: '<path d="M12 4v11M8 11l4 4 4-4" /><path d="M5 19h14" />',
  copy: '<rect x="8" y="8" width="11" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2" />',
  print: '<path d="M7 9V4h10v5M7 17H4v-6h16v6h-3" /><path d="M7 14h10v6H7v-6Z" />',
  sun: '<circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />',
  check: '<path d="m5 12 4 4L19 6" />',
  alert: '<path d="M12 4 3 20h18L12 4Z" /><path d="M12 10v4M12 17h.01" />',
  info: '<circle cx="12" cy="12" r="8" /><path d="M12 11v5M12 8h.01" />',
  chart: '<path d="M4 19V5M4 19h16" /><path d="m7 15 4-5 3 3 5-7" />',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" />',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6" />',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />'
};

/* ---------- Small helpers ---------- */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const icon = (name, className = '') => `<svg viewBox="0 0 24 24" aria-hidden="true"${className ? ` class="${className}"` : ''}>${ICONS[name] || ''}</svg>`;
const pad = (value) => String(value).padStart(2, '0');

function t(key, vars) {
  let value = STRINGS[lang]?.[key] ?? STRINGS.id[key] ?? key;
  if (vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.replaceAll(`{${name}}`, replacement);
    }
  }
  return value;
}

function locale() { return LOCALES[lang] || LOCALES.id; }

function rupiah(value, signed = false) {
  const number = Math.round(Number(value) || 0);
  const sign = number < 0 ? '−' : signed && number > 0 ? '+' : '';
  return `${sign}Rp ${Math.abs(number).toLocaleString('id-ID')}`;
}

function compactRupiah(value) {
  const number = Number(value) || 0;
  const formatted = new Intl.NumberFormat(locale(), {
    notation: 'compact',
    maximumFractionDigits: 1
  }).format(Math.abs(number));
  return `${number < 0 ? '−' : ''}Rp ${formatted}`;
}

function toISODate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function monthKey(date) { return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`; }

function monthFromKey(key) {
  const [year, month] = String(key).split('-').map(Number);
  return new Date(year, (month || 1) - 1, 1);
}

function startOfMonth(date) { return new Date(date.getFullYear(), date.getMonth(), 1); }

function daysInMonth(date) { return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(); }

function formatMonth(date) {
  return new Intl.DateTimeFormat(locale(), { month: 'long', year: 'numeric' }).format(date);
}

function formatDate(iso) {
  const date = new Date(`${iso}T00:00:00`);
  return new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short' }).format(date);
}

function categoryMeta(type, key) {
  return (CATEGORIES[type] || []).find((item) => item.key === key) || { key, label: 'catOther' };
}

function categoryName(type, key) { return t(categoryMeta(type, key).label); }

function methodName(key) {
  const method = METHODS.find((item) => item.key === key);
  return method ? t(method.label) : t('methodOther');
}

function descriptionOf(tx) {
  return tx.descKey ? t(tx.descKey) : (tx.description || '');
}

function currentTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

/* ---------- Data ---------- */
function seedData() {
  const now = new Date();
  const plans = [
    {
      offset: 0,
      items: [
        [2, 'income', 'iuran', 2400000, 'transfer', 'seedDues'],
        [3, 'expense', 'konsumsi', 320000, 'qris', 'seedSnacks'],
        [4, 'expense', 'transport', 185000, 'tunai', 'seedTransport'],
        [5, 'expense', 'peralatan', 420000, 'transfer', 'seedEquipment'],
        [6, 'expense', 'operasional', 260000, 'transfer', 'seedInternet'],
        [7, 'income', 'donasi', 450000, 'transfer', 'seedDonation']
      ]
    },
    {
      offset: 1,
      items: [
        [2, 'income', 'iuran', 2400000, 'transfer', 'seedDues'],
        [5, 'expense', 'konsumsi', 385000, 'qris', 'seedSnacks'],
        [8, 'expense', 'transport', 210000, 'tunai', 'seedTransport'],
        [9, 'income', 'donasi', 600000, 'transfer', 'seedDonation'],
        [12, 'expense', 'operasional', 260000, 'transfer', 'seedInternet'],
        [18, 'expense', 'peralatan', 260000, 'transfer', 'seedEquipment'],
        [21, 'income', 'penjualan', 875000, 'qris', 'seedSales'],
        [24, 'expense', 'lain', 120000, 'tunai', 'seedPrint']
      ]
    },
    {
      offset: 2,
      items: [
        [3, 'income', 'iuran', 2350000, 'transfer', 'seedDues'],
        [6, 'expense', 'konsumsi', 410000, 'qris', 'seedSnacks'],
        [10, 'expense', 'transport', 190000, 'tunai', 'seedTransport'],
        [14, 'expense', 'operasional', 260000, 'transfer', 'seedInternet'],
        [17, 'income', 'donasi', 300000, 'transfer', 'seedDonation'],
        [19, 'expense', 'peralatan', 480000, 'transfer', 'seedEquipment'],
        [26, 'expense', 'lain', 95000, 'tunai', 'seedPrint']
      ]
    },
    {
      offset: 3,
      items: [
        [2, 'income', 'iuran', 2350000, 'transfer', 'seedDues'],
        [4, 'expense', 'konsumsi', 350000, 'qris', 'seedSnacks'],
        [9, 'expense', 'transport', 230000, 'tunai', 'seedTransport'],
        [13, 'expense', 'operasional', 260000, 'transfer', 'seedInternet'],
        [20, 'income', 'penjualan', 640000, 'qris', 'seedSales'],
        [23, 'expense', 'peralatan', 180000, 'transfer', 'seedEquipment']
      ]
    },
    {
      offset: 4,
      items: [
        [2, 'income', 'iuran', 2300000, 'transfer', 'seedDues'],
        [7, 'expense', 'konsumsi', 395000, 'qris', 'seedSnacks'],
        [11, 'income', 'donasi', 500000, 'transfer', 'seedDonation'],
        [12, 'expense', 'transport', 175000, 'tunai', 'seedTransport'],
        [16, 'expense', 'operasional', 260000, 'transfer', 'seedInternet'],
        [22, 'expense', 'lain', 140000, 'tunai', 'seedPrint']
      ]
    },
    {
      offset: 5,
      items: [
        [3, 'income', 'iuran', 2300000, 'transfer', 'seedDues'],
        [5, 'expense', 'konsumsi', 300000, 'qris', 'seedSnacks'],
        [8, 'expense', 'transport', 160000, 'tunai', 'seedTransport'],
        [15, 'expense', 'operasional', 260000, 'transfer', 'seedInternet'],
        [20, 'expense', 'peralatan', 520000, 'transfer', 'seedEquipment'],
        [24, 'income', 'penjualan', 1120000, 'qris', 'seedSales']
      ]
    }
  ];

  const transactions = [];
  plans.forEach((plan) => {
    const base = new Date(now.getFullYear(), now.getMonth() - plan.offset, 1);
    plan.items.forEach((item, index) => {
      const [plannedDay, type, category, amount, method, descKey] = item;
      const day = plan.offset === 0 ? Math.min(plannedDay, now.getDate()) : plannedDay;
      const date = new Date(base.getFullYear(), base.getMonth(), Math.min(day, daysInMonth(base)));
      transactions.push({
        id: `seed-${plan.offset}-${index}`,
        type,
        category,
        amount,
        method,
        descKey,
        date: toISODate(date),
        receipt: null
      });
    });
  });

  return {
    version: 1,
    transactions,
    budgets: {
      konsumsi: 1500000,
      transport: 500000,
      peralatan: 450000,
      operasional: 700000,
      lain: 300000
    }
  };
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && parsed.budgets) {
        return {
          version: 1,
          transactions: parsed.transactions,
          budgets: { ...seedData().budgets, ...parsed.budgets }
        };
      }
    }
  } catch {}
  const seeded = seedData();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded)); } catch {}
  return seeded;
}

/* ---------- State ---------- */
let lang = localStorage.getItem('nd-language') === 'en' ? 'en' : 'id';
let view = 'overview';
let viewMonth = startOfMonth(new Date());
let data = { version: 1, transactions: [], budgets: {} };
let filters = { q: '', type: 'all', category: 'all' };
let editingId = null;
let receiptDraft = null;
let confirmCallback = null;
let toastTimer = null;

/* ---------- Derived data ---------- */
function allTransactions() {
  return [...data.transactions].sort((a, b) => {
    if (a.date === b.date) return String(b.id).localeCompare(String(a.id));
    return a.date < b.date ? 1 : -1;
  });
}

function monthTransactions(key = monthKey(viewMonth)) {
  return allTransactions().filter((tx) => tx.date.startsWith(key));
}

function previousMonthDate(date) {
  return new Date(date.getFullYear(), date.getMonth() - 1, 1);
}

function sumByType(txs, type) {
  return txs.filter((tx) => tx.type === type).reduce((total, tx) => total + Number(tx.amount || 0), 0);
}

function budgetTotal() {
  return EXPENSE_CATEGORIES.reduce((total, category) => total + (Number(data.budgets[category.key]) || 0), 0);
}

function expensesByCategory(txs) {
  const totals = {};
  EXPENSE_CATEGORIES.forEach((category) => { totals[category.key] = 0; });
  txs.filter((tx) => tx.type === 'expense').forEach((tx) => {
    totals[tx.category] = (totals[tx.category] || 0) + Number(tx.amount || 0);
  });
  return totals;
}

function budgetStatus(percent) {
  if (percent > 100) return 'over';
  if (percent >= 75) return 'near';
  return 'safe';
}

function statusLabel(status) {
  return status === 'over' ? t('statusOver') : status === 'near' ? t('statusNear') : t('statusSafe');
}

function meterClass(status) {
  return status === 'over' ? 'meter over' : status === 'near' ? 'meter warn' : 'meter';
}

function deltaText(current, previous) {
  if (!previous) return t('noPrevData');
  const difference = current - previous;
  if (Math.abs(difference) < 1) return t('sameAsPrev');
  return t(difference > 0 ? 'higherThanPrev' : 'lowerThanPrev', { amount: rupiah(Math.abs(difference)) });
}

/* ---------- Chrome ---------- */
function updateChrome() {
  document.documentElement.lang = lang;
  $('#month-label').textContent = formatMonth(viewMonth);
  const langNext = lang === 'id' ? 'EN' : 'ID';
  $('#lang-toggle').textContent = langNext;
  $('#lang-toggle').setAttribute('aria-label', `${langNext} — ${t('langSwitch')}`);
  const themeButton = $('#theme-toggle');
  themeButton.innerHTML = icon(currentTheme() === 'dark' ? 'sun' : 'moon');
  themeButton.setAttribute('aria-label', currentTheme() === 'dark' ? t('themeLight') : t('themeDark'));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = currentTheme() === 'dark' ? '#120f10' : '#faf6f3';
  $('#month-switch').setAttribute('aria-label', t('monthGroup'));
  $('#prev-month').setAttribute('aria-label', t('monthPrev'));
  $('#next-month').setAttribute('aria-label', t('monthNext'));
  $('#menu-btn').setAttribute('aria-label', t('menuBtn'));
  $('#add-tx').setAttribute('aria-label', t('addTransaction'));
  $('#close-menu').setAttribute('aria-label', t('menuClose'));
  $$('.dialog-head [data-close-dialog]').forEach((button) => button.setAttribute('aria-label', t('close')));
  $('#page-title').textContent = t(`page${view.charAt(0).toUpperCase()}${view.slice(1)}`);
  $$('[data-view-link]').forEach((link) => {
    if (link.dataset.viewLink === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  $$('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  $('#tx-desc').setAttribute('placeholder', t('descPlaceholder'));
  $('.brand').setAttribute('aria-label', t('brandLabel'));
}

function setView(next) {
  view = VIEWS.includes(next) ? next : 'overview';
  if (location.hash.slice(1) !== view) history.replaceState(null, '', `#${view}`);
  renderView();
  updateChrome();
}

function renderView() {
  const main = $('#main');
  if (view === 'transactions') main.innerHTML = renderTransactionsView();
  else if (view === 'budgets') main.innerHTML = renderBudgetsView();
  else if (view === 'reports') main.innerHTML = renderReportsView();
  else main.innerHTML = renderOverview();
  bindViewEvents();
  updateChrome();
}

/* ---------- View: overview ---------- */
function renderOverview() {
  const txs = monthTransactions();
  const previousTxs = monthTransactions(monthKey(previousMonthDate(viewMonth)));
  const income = sumByType(txs, 'income');
  const expense = sumByType(txs, 'expense');
  const previousIncome = sumByType(previousTxs, 'income');
  const previousExpense = sumByType(previousTxs, 'expense');
  const net = income - expense;
  const previousNet = previousIncome - previousExpense;
  const totalBudget = budgetTotal();
  const left = totalBudget - expense;
  const spentPercent = totalBudget ? (expense / totalBudget) * 100 : (expense > 0 ? 100 : 0);
  const tone = left < 0 ? 'var(--danger)' : spentPercent >= 75 ? 'var(--warn)' : 'var(--income)';

  return `
    <div class="view-head">
      <div>
        <h2>${escapeHtml(t('pageOverview'))}</h2>
        <p>${escapeHtml(t('overviewSub', { month: formatMonth(viewMonth) }))}</p>
      </div>
      <span class="badge">${escapeHtml(t('lastSixMonths'))}</span>
    </div>

    <div class="stat-grid">
      <article class="stat" style="--tone:var(--income)">
        <div class="stat-top"><span class="stat-label">${escapeHtml(t('incomeThisMonth'))}</span><span class="stat-icon">${icon('income')}</span></div>
        <p class="stat-value">${escapeHtml(rupiah(income))}</p>
        <p class="stat-sub">${escapeHtml(deltaText(income, previousIncome))}</p>
      </article>
      <article class="stat" style="--tone:var(--expense)">
        <div class="stat-top"><span class="stat-label">${escapeHtml(t('expenseThisMonth'))}</span><span class="stat-icon">${icon('expense')}</span></div>
        <p class="stat-value">${escapeHtml(rupiah(expense))}</p>
        <p class="stat-sub">${escapeHtml(deltaText(expense, previousExpense))}</p>
      </article>
      <article class="stat" style="--tone:var(--accent)">
        <div class="stat-top"><span class="stat-label">${escapeHtml(t('netBalance'))}</span><span class="stat-icon">${icon('wallet')}</span></div>
        <p class="stat-value">${escapeHtml(rupiah(net))}</p>
        <p class="stat-sub">${escapeHtml(deltaText(net, previousNet))}</p>
      </article>
      <article class="stat" style="--tone:${tone}">
        <div class="stat-top"><span class="stat-label">${escapeHtml(t('budgetLeft'))}</span><span class="stat-icon">${icon('target')}</span></div>
        <p class="stat-value">${escapeHtml(rupiah(left))}</p>
        <p class="stat-sub">${escapeHtml(t('ofBudget', { used: rupiah(expense), budget: rupiah(totalBudget) }))}</p>
      </article>
    </div>

    <div class="overview-grid">
      <section class="card" aria-labelledby="cashflow-heading">
        <div class="card-head">
          <div>
            <h2 id="cashflow-heading">${escapeHtml(t('cashflowTitle'))}</h2>
            <p>${escapeHtml(t('cashflowSub'))}</p>
          </div>
          <div class="legend" aria-hidden="true">
            <span><i class="dot" style="--tone:var(--income)"></i>${escapeHtml(t('income'))}</span>
            <span><i class="dot" style="--tone:var(--expense)"></i>${escapeHtml(t('expense'))}</span>
          </div>
        </div>
        ${renderCashflow()}
      </section>

      <section class="card" aria-labelledby="category-heading">
        <div class="card-head">
          <div>
            <h2 id="category-heading">${escapeHtml(t('categoryTitle'))}</h2>
            <p>${escapeHtml(t('categorySub'))}</p>
          </div>
        </div>
        ${renderCategoryBreakdown(txs, expense)}
      </section>
    </div>

    <div class="overview-bottom">
      <section class="card" aria-labelledby="budget-heading">
        <div class="card-head">
          <div>
            <h2 id="budget-heading">${escapeHtml(t('budgetTitle'))}</h2>
            <p>${escapeHtml(t('budgetSub'))}</p>
          </div>
          <a class="link-btn" href="#budgets">${escapeHtml(t('manageBudgets'))}</a>
        </div>
        ${renderBudgetOverview(txs)}
      </section>

      <section class="card" aria-labelledby="recent-heading">
        <div class="card-head">
          <div>
            <h2 id="recent-heading">${escapeHtml(t('recentTitle'))}</h2>
            <p>${escapeHtml(t('recentSub'))}</p>
          </div>
          <a class="link-btn" href="#transactions">${escapeHtml(t('viewAll'))}</a>
        </div>
        ${renderRecent(txs)}
      </section>
    </div>
  `;
}

function renderCashflow() {
  const months = [];
  for (let index = 5; index >= 0; index -= 1) {
    months.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - index, 1));
  }
  const rows = months.map((date) => {
    const txs = monthTransactions(monthKey(date));
    return { date, income: sumByType(txs, 'income'), expense: sumByType(txs, 'expense') };
  });
  const max = Math.max(1, ...rows.flatMap((row) => [row.income, row.expense]));
  const current = monthKey(viewMonth);
  return `
    <div class="cashflow" aria-hidden="true">
      ${rows.map((row) => `
        <div class="cash-col${monthKey(row.date) === current ? ' is-current' : ''}">
          <div class="cash-bars">
            <span class="cash-bar income" style="height:${row.income ? Math.max(4, Math.round(row.income / max * 100)) : 2}%;opacity:${row.income ? 1 : .18}"></span>
            <span class="cash-bar expense" style="height:${row.expense ? Math.max(4, Math.round(row.expense / max * 100)) : 2}%;opacity:${row.expense ? .85 : .18}"></span>
          </div>
          <span class="cash-label">${escapeHtml(new Intl.DateTimeFormat(locale(), { month: 'short' }).format(row.date))}</span>
        </div>
      `).join('')}
    </div>
    <table class="sr-only">
      <caption>${escapeHtml(t('cashflowAria'))}</caption>
      <thead><tr><th>${escapeHtml(t('tableDate'))}</th><th>${escapeHtml(t('income'))}</th><th>${escapeHtml(t('expense'))}</th></tr></thead>
      <tbody>
        ${rows.map((row) => `<tr><td>${escapeHtml(formatMonth(row.date))}</td><td>${escapeHtml(rupiah(row.income))}</td><td>${escapeHtml(rupiah(row.expense))}</td></tr>`).join('')}
      </tbody>
    </table>
  `;
}

function renderCategoryBreakdown(txs, totalExpense) {
  const totals = expensesByCategory(txs);
  const rows = EXPENSE_CATEGORIES
    .map((category) => ({ ...category, amount: totals[category.key] || 0 }))
    .filter((category) => category.amount > 0)
    .sort((a, b) => b.amount - a.amount);
  if (!rows.length) return `<p class="report-note">${escapeHtml(t('categoryEmpty'))}</p>`;
  const max = rows[0].amount || 1;
  return `
    <div class="cat-list">
      ${rows.map((row) => `
        <div class="cat-row">
          <div class="cat-line">
            <span class="cat-name">${escapeHtml(t(row.label))}</span>
            <span class="cat-amount" title="${escapeHtml(rupiah(row.amount))}">${escapeHtml(compactRupiah(row.amount))} · ${Math.round(row.amount / (totalExpense || 1) * 100)}%</span>
          </div>
          <div class="meter" aria-hidden="true"><span style="width:${Math.max(3, Math.round(row.amount / max * 100))}%"></span></div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderBudgetOverview(txs) {
  const totals = expensesByCategory(txs);
  return `
    <div class="budget-list">
      ${EXPENSE_CATEGORIES.map((category) => {
        const budget = Number(data.budgets[category.key]) || 0;
        const spent = totals[category.key] || 0;
        const percent = budget ? (spent / budget) * 100 : (spent > 0 ? 100 : 0);
        const status = budgetStatus(percent);
        return `
          <div class="budget-row">
            <div class="budget-top">
              <strong>${escapeHtml(t(category.label))}</strong>
              <span class="budget-figures"><b>${escapeHtml(compactRupiah(spent))}</b> / ${escapeHtml(budget ? compactRupiah(budget) : t('noBudget'))}</span>
            </div>
            <div class="${meterClass(status)}" aria-hidden="true"><span style="width:${Math.min(100, Math.max(0, percent))}%"></span></div>
            <div class="budget-meta">
              <span>${escapeHtml(budget ? (budget - spent < 0 ? t('overAmount', { amount: compactRupiah(spent - budget) }) : t('leftAmount', { amount: compactRupiah(budget - spent) })) : t('noBudget'))}</span>
              <span class="status-text ${status}">${escapeHtml(statusLabel(status))} · ${Math.round(percent)}%</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderRecent(txs) {
  const recent = txs.slice(0, 5);
  if (!recent.length) {
    return `<div class="empty"><p>${escapeHtml(t('recentEmpty'))}</p><button class="btn primary sm" type="button" data-action="add">${icon('plus')} ${escapeHtml(t('addTransaction'))}</button></div>`;
  }
  return `
    <div class="recent-list">
      ${recent.map((tx) => `
        <div class="recent-item">
          <span class="recent-icon" style="--tone:${tx.type === 'income' ? 'var(--income)' : 'var(--expense)'}">${icon(tx.type === 'income' ? 'income' : 'expense')}</span>
          <span class="recent-copy">
            <strong>${escapeHtml(descriptionOf(tx))}</strong>
            <span>${escapeHtml(formatDate(tx.date))} · ${escapeHtml(categoryName(tx.type, tx.category))}</span>
          </span>
          <span class="recent-amount ${tx.type === 'income' ? 'in' : 'out'}">${escapeHtml(`${tx.type === 'income' ? '+' : '−'}${rupiah(tx.amount)}`)}</span>
        </div>
      `).join('')}
    </div>
  `;
}

/* ---------- View: transactions ---------- */
function renderTransactionsView() {
  return `
    <div class="view-head">
      <div>
        <h2>${escapeHtml(t('pageTransactions'))}</h2>
        <p>${escapeHtml(t('ofMonth', { month: formatMonth(viewMonth) }).replace('· ', ''))}</p>
      </div>
      <button class="btn ghost sm" type="button" data-action="export-csv">${icon('download')} ${escapeHtml(t('exportCsv'))}</button>
    </div>

    <div class="toolbar">
      <label class="field search-field">
        <span class="sr-only">${escapeHtml(t('searchLabel'))}</span>
        ${icon('search')}
        <input id="tx-search" type="search" value="${escapeHtml(filters.q)}" placeholder="${escapeHtml(t('searchPlaceholder'))}" autocomplete="off" />
      </label>
      <label class="field">
        <span class="field-label">${escapeHtml(t('type'))}</span>
        <select id="tx-filter-type">
          <option value="all"${filters.type === 'all' ? ' selected' : ''}>${escapeHtml(t('allTypes'))}</option>
          <option value="income"${filters.type === 'income' ? ' selected' : ''}>${escapeHtml(t('income'))}</option>
          <option value="expense"${filters.type === 'expense' ? ' selected' : ''}>${escapeHtml(t('expense'))}</option>
        </select>
      </label>
      <label class="field">
        <span class="field-label">${escapeHtml(t('category'))}</span>
        <select id="tx-filter-category">
          <option value="all"${filters.category === 'all' ? ' selected' : ''}>${escapeHtml(t('allCategories'))}</option>
          ${[...CATEGORIES.income, ...CATEGORIES.expense].map((category) => `<option value="${escapeHtml(category.key)}"${filters.category === category.key ? ' selected' : ''}>${escapeHtml(t(category.label))}</option>`).join('')}
        </select>
      </label>
      <div class="spacer"></div>
      <div class="toolbar-actions">
        <button class="btn primary" type="button" data-action="add">${icon('plus')} ${escapeHtml(t('addTransaction'))}</button>
      </div>
    </div>

    <div class="result-line">
      <p class="mono" id="tx-count" aria-live="polite"></p>
      <button class="link-btn" type="button" data-action="clear-filters" id="clear-filters" hidden>${escapeHtml(t('clearFilters'))}</button>
    </div>
    <div id="tx-results"></div>
  `;
}

function filteredTransactions() {
  const term = filters.q.trim().toLowerCase();
  return monthTransactions().filter((tx) => {
    if (filters.type !== 'all' && tx.type !== filters.type) return false;
    if (filters.category !== 'all' && tx.category !== filters.category) return false;
    if (!term) return true;
    const haystack = [
      descriptionOf(tx),
      categoryName(tx.type, tx.category),
      methodName(tx.method),
      String(tx.amount),
      rupiah(tx.amount),
      formatDate(tx.date),
      tx.date
    ].join(' ').toLowerCase();
    return haystack.includes(term);
  });
}

function renderTxResults() {
  const results = filteredTransactions();
  const monthTxs = monthTransactions();
  const count = $('#tx-count');
  const clear = $('#clear-filters');
  const hasFilters = filters.q.trim() !== '' || filters.type !== 'all' || filters.category !== 'all';
  if (count) {
    count.textContent = results.length === monthTxs.length
      ? `${t('transactionsCount', { count: results.length })} ${t('ofMonth', { month: formatMonth(viewMonth) })}`
      : t('filteredCount', { shown: results.length, total: monthTxs.length });
  }
  if (clear) clear.hidden = !hasFilters;

  const target = $('#tx-results');
  if (!target) return;

  if (!results.length) {
    target.innerHTML = `
      <div class="empty">
        ${icon(hasFilters ? 'search' : 'receipt')}
        <h3>${escapeHtml(hasFilters ? t('noResults') : t('noTransactions'))}</h3>
        <p>${escapeHtml(hasFilters ? t('noResultsBody') : t('noTransactionsBody'))}</p>
        ${hasFilters
          ? `<button class="btn ghost sm" type="button" data-action="clear-filters">${escapeHtml(t('clearFilters'))}</button>`
          : `<button class="btn primary sm" type="button" data-action="add">${icon('plus')} ${escapeHtml(t('addTransaction'))}</button>`}
      </div>
    `;
    return;
  }

  const income = sumByType(results, 'income');
  const expense = sumByType(results, 'expense');
  target.innerHTML = `
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${escapeHtml(t('pageTransactions'))} — ${escapeHtml(formatMonth(viewMonth))}</caption>
        <thead>
          <tr>
            <th scope="col">${escapeHtml(t('tableDate'))}</th>
            <th scope="col">${escapeHtml(t('tableDescription'))}</th>
            <th scope="col">${escapeHtml(t('tableCategory'))}</th>
            <th scope="col">${escapeHtml(t('tableMethod'))}</th>
            <th scope="col">${escapeHtml(t('tableReceipt'))}</th>
            <th scope="col" style="text-align:right">${escapeHtml(t('tableAmount'))}</th>
            <th scope="col" style="text-align:right">${escapeHtml(t('tableActions'))}</th>
          </tr>
        </thead>
        <tbody>
          ${results.map((tx) => `
            <tr>
              <td data-label="${escapeHtml(t('tableDate'))}" class="cell-date">${escapeHtml(formatDate(tx.date))}</td>
              <td data-label="${escapeHtml(t('tableDescription'))}" class="cell-desc">
                <strong>${escapeHtml(descriptionOf(tx))}</strong>
                <span>${tx.type === 'income' ? escapeHtml(t('income')) : escapeHtml(t('expense'))}</span>
              </td>
              <td data-label="${escapeHtml(t('tableCategory'))}"><span class="cat-pill">${escapeHtml(categoryName(tx.type, tx.category))}</span></td>
              <td data-label="${escapeHtml(t('tableMethod'))}">${escapeHtml(methodName(tx.method))}</td>
              <td data-label="${escapeHtml(t('tableReceipt'))}">
                ${tx.receipt
                  ? `<button class="row-btn receipt-btn" type="button" data-action="receipt" data-id="${escapeHtml(tx.id)}" aria-label="${escapeHtml(`${t('viewReceipt')}: ${descriptionOf(tx)}`)}">${icon('receipt')}</button>`
                  : '<span style="color:var(--faint)">—</span>'}
              </td>
              <td data-label="${escapeHtml(t('tableAmount'))}" class="amount ${tx.type === 'income' ? 'in' : 'out'}">${escapeHtml(`${tx.type === 'income' ? '+' : '−'}${rupiah(tx.amount)}`)}</td>
              <td data-label="${escapeHtml(t('tableActions'))}" class="row-actions-cell">
                <div class="row-actions">
                  <button class="row-btn" type="button" data-action="edit" data-id="${escapeHtml(tx.id)}" aria-label="${escapeHtml(`${t('editTransaction')}: ${descriptionOf(tx)}`)}">${icon('edit')}</button>
                  <button class="row-btn danger" type="button" data-action="delete" data-id="${escapeHtml(tx.id)}" aria-label="${escapeHtml(`${t('deleteTransaction')}: ${descriptionOf(tx)}`)}">${icon('trash')}</button>
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
    <div class="table-foot">
      <span class="in">${escapeHtml(t('totalIncome'))}: <b>${escapeHtml(rupiah(income))}</b></span>
      <span class="out">${escapeHtml(t('totalExpense'))}: <b>${escapeHtml(rupiah(expense))}</b></span>
      <span>${escapeHtml(t('netBalance'))}: <b>${escapeHtml(rupiah(income - expense))}</b></span>
    </div>
  `;
}

/* ---------- View: budgets ---------- */
function renderBudgetsView() {
  const txs = monthTransactions();
  const totals = expensesByCategory(txs);
  const totalBudget = budgetTotal();
  const spent = sumByType(txs, 'expense');
  const left = totalBudget - spent;
  const percent = totalBudget ? (spent / totalBudget) * 100 : (spent > 0 ? 100 : 0);

  return `
    <div class="view-head">
      <div>
        <h2>${escapeHtml(t('pageBudgets'))}</h2>
        <p>${escapeHtml(t('budgetsSub'))}</p>
      </div>
      <span class="badge">${escapeHtml(formatMonth(viewMonth))}</span>
    </div>

    <div class="budget-grid">
      <section class="card" aria-labelledby="budget-edit-heading">
        <div class="card-head">
          <div>
            <h2 id="budget-edit-heading">${escapeHtml(t('budgetTitle'))}</h2>
            <p>${escapeHtml(t('budgetSub'))}</p>
          </div>
        </div>
        <div class="budget-edit">
          ${EXPENSE_CATEGORIES.map((category) => {
            const budget = Number(data.budgets[category.key]) || 0;
            const categorySpent = totals[category.key] || 0;
            const categoryPercent = budget ? (categorySpent / budget) * 100 : (categorySpent > 0 ? 100 : 0);
            const status = budgetStatus(categoryPercent);
            return `
              <div class="budget-edit-row">
                <div class="budget-edit-info">
                  <strong>${escapeHtml(t(category.label))}</strong>
                  <span>${escapeHtml(t('ofBudget', { used: rupiah(categorySpent), budget: budget ? rupiah(budget) : t('noBudget') }))}</span>
                  <div class="${meterClass(status)}" aria-hidden="true" style="margin-top:7px"><span style="width:${Math.min(100, Math.max(0, categoryPercent))}%"></span></div>
                  <div class="budget-meta">
                    <span>${escapeHtml(budget ? (budget - categorySpent < 0 ? t('overAmount', { amount: rupiah(categorySpent - budget) }) : t('leftAmount', { amount: rupiah(budget - categorySpent) })) : t('noBudget'))}</span>
                    <span class="status-text ${status}">${escapeHtml(statusLabel(status))} · ${Math.round(categoryPercent)}%</span>
                  </div>
                </div>
                <label class="budget-input">
                  <span aria-hidden="true">Rp</span>
                  <span class="sr-only">${escapeHtml(t('budgetInputLabel', { category: t(category.label) }))}</span>
                  <input type="number" min="0" step="10000" value="${budget}" data-budget="${escapeHtml(category.key)}" inputmode="numeric" />
                </label>
              </div>
            `;
          }).join('')}
        </div>
        <div class="budget-note">${icon('info')}<span>${escapeHtml(t('budgetNote'))}</span></div>
      </section>

      <aside class="card summary-card" aria-labelledby="budget-summary-heading">
        <div class="card-head">
          <div>
            <h2 id="budget-summary-heading">${escapeHtml(t('remainingBudget'))}</h2>
            <p>${escapeHtml(formatMonth(viewMonth))}</p>
          </div>
        </div>
        <p class="big-number">${escapeHtml(rupiah(left))}</p>
        <p class="summary-sub">${escapeHtml(t('ofBudget', { used: rupiah(spent), budget: rupiah(totalBudget) }))}</p>
        <div class="${meterClass(budgetStatus(percent))}" aria-hidden="true" style="margin-top:16px"><span style="width:${Math.min(100, Math.max(0, percent))}%"></span></div>
        <div class="summary-divider"></div>
        <div class="summary-list">
          <div class="summary-line"><span>${escapeHtml(t('totalBudget'))}</span><b>${escapeHtml(rupiah(totalBudget))}</b></div>
          <div class="summary-line"><span>${escapeHtml(t('spentThisMonth'))}</span><b class="out">${escapeHtml(rupiah(spent))}</b></div>
          <div class="summary-line"><span>${escapeHtml(t('remainingBudget'))}</span><b class="${left < 0 ? 'out' : 'in'}">${escapeHtml(rupiah(left))}</b></div>
        </div>
      </aside>
    </div>
  `;
}

/* ---------- View: reports ---------- */
function renderReportsView() {
  const txs = monthTransactions();
  const previousTxs = monthTransactions(monthKey(previousMonthDate(viewMonth)));
  const income = sumByType(txs, 'income');
  const expense = sumByType(txs, 'expense');
  const net = income - expense;
  const previousIncome = sumByType(previousTxs, 'income');
  const previousExpense = sumByType(previousTxs, 'expense');
  const previousNet = previousIncome - previousExpense;
  const totals = expensesByCategory(txs);
  const categories = EXPENSE_CATEGORIES
    .map((category) => ({ ...category, amount: totals[category.key] || 0 }))
    .filter((category) => category.amount > 0)
    .sort((a, b) => b.amount - a.amount);
  const totalExpense = expense || 1;
  const totalBudget = budgetTotal();
  const hasPrevious = previousTxs.length > 0;
  const value = (amount) => (hasPrevious ? rupiah(amount) : t('noPrevDataShort'));

  return `
    <div class="view-head">
      <div>
        <h2>${escapeHtml(t('pageReports'))}</h2>
        <p>${escapeHtml(t('reportsSub'))}</p>
      </div>
      <span class="badge">${escapeHtml(formatMonth(viewMonth))}</span>
    </div>

    <section class="report-hero" aria-labelledby="report-hero-heading">
      <div>
        <span class="kicker">${escapeHtml(t('monthSummary'))}</span>
        <h2 id="report-hero-heading">${escapeHtml(rupiah(net))}</h2>
        <p>${escapeHtml(t('netThisMonth'))} · ${escapeHtml(t('transactionsCount', { count: txs.length }))}</p>
      </div>
      <div class="report-actions">
        <button class="btn ghost sm" type="button" data-action="export-month">${icon('download')} ${escapeHtml(t('exportMonth'))}</button>
        <button class="btn ghost sm" type="button" data-action="copy-summary">${icon('copy')} ${escapeHtml(t('copySummary'))}</button>
        <button class="btn ghost sm" type="button" data-action="print">${icon('print')} ${escapeHtml(t('printReport'))}</button>
      </div>
    </section>

    <div class="report-grid">
      <section class="card" aria-labelledby="top-categories-heading">
        <div class="card-head">
          <div>
            <h2 id="top-categories-heading">${escapeHtml(t('topCategories'))}</h2>
            <p>${escapeHtml(t('ofMonth', { month: formatMonth(viewMonth) }).replace('· ', ''))}</p>
          </div>
        </div>
        ${categories.length ? `
          <table class="report-table">
            <caption class="sr-only">${escapeHtml(t('topCategories'))}</caption>
            <thead><tr><th scope="col">${escapeHtml(t('categoryColumn'))}</th><th scope="col">${escapeHtml(t('tableAmount'))}</th><th scope="col">${escapeHtml(t('shareColumn'))}</th></tr></thead>
            <tbody>
              ${categories.map((category) => `
                <tr>
                  <td>${escapeHtml(t(category.label))}</td>
                  <td>${escapeHtml(rupiah(category.amount))}</td>
                  <td class="muted">${Math.round(category.amount / totalExpense * 100)}%</td>
                </tr>
              `).join('')}
              <tr class="total"><td>${escapeHtml(t('totalExpense'))}</td><td>${escapeHtml(rupiah(expense))}</td><td>100%</td></tr>
            </tbody>
          </table>
        ` : `<p class="report-note">${escapeHtml(t('noExpenses'))}</p>`}
      </section>

      <section class="card" aria-labelledby="comparison-heading">
        <div class="card-head">
          <div>
            <h2 id="comparison-heading">${escapeHtml(t('comparisonTitle'))}</h2>
            <p>${escapeHtml(t('previousMonth'))} · ${escapeHtml(formatMonth(previousMonthDate(viewMonth)))}</p>
          </div>
        </div>
        <table class="report-table">
          <caption class="sr-only">${escapeHtml(t('comparisonTitle'))}</caption>
          <thead><tr><th scope="col">${escapeHtml(t('Metric'))}</th><th scope="col">${escapeHtml(t('currentMonth'))}</th><th scope="col">${escapeHtml(t('previousMonth'))}</th></tr></thead>
          <tbody>
            <tr><td>${escapeHtml(t('income'))}</td><td>${escapeHtml(rupiah(income))}</td><td class="muted">${escapeHtml(value(previousIncome))}</td></tr>
            <tr><td>${escapeHtml(t('expense'))}</td><td>${escapeHtml(rupiah(expense))}</td><td class="muted">${escapeHtml(value(previousExpense))}</td></tr>
            <tr class="total"><td>${escapeHtml(t('netBalance'))}</td><td>${escapeHtml(rupiah(net))}</td><td class="muted">${escapeHtml(value(previousNet))}</td></tr>
            <tr><td>${escapeHtml(t('summaryTransactions'))}</td><td>${txs.length}</td><td class="muted">${hasPrevious ? previousTxs.length : t('noPrevDataShort')}</td></tr>
          </tbody>
        </table>
      </section>
    </div>

    <section class="card" aria-labelledby="budget-actual-heading">
      <div class="card-head">
        <div>
          <h2 id="budget-actual-heading">${escapeHtml(t('budgetVsActual'))}</h2>
          <p>${escapeHtml(formatMonth(viewMonth))} · ${escapeHtml(t('totalBudget'))}: ${escapeHtml(rupiah(totalBudget))}</p>
        </div>
      </div>
      <table class="report-table">
        <caption class="sr-only">${escapeHtml(t('budgetVsActual'))}</caption>
        <thead>
          <tr>
            <th scope="col">${escapeHtml(t('categoryColumn'))}</th>
            <th scope="col">${escapeHtml(t('budgetColumn'))}</th>
            <th scope="col">${escapeHtml(t('actualColumn'))}</th>
            <th scope="col">${escapeHtml(t('differenceColumn'))}</th>
          </tr>
        </thead>
        <tbody>
          ${EXPENSE_CATEGORIES.map((category) => {
            const budget = Number(data.budgets[category.key]) || 0;
            const spent = totals[category.key] || 0;
            const difference = budget - spent;
            return `
              <tr>
                <td>${escapeHtml(t(category.label))}</td>
                <td>${escapeHtml(budget ? rupiah(budget) : t('noBudget'))}</td>
                <td>${escapeHtml(rupiah(spent))}</td>
                <td class="${difference < 0 ? 'out' : 'muted'}" style="${difference < 0 ? 'color:var(--danger)' : ''}">${escapeHtml(rupiah(difference, true))}</td>
              </tr>
            `;
          }).join('')}
          <tr class="total">
            <td>${escapeHtml(t('totalBudget'))}</td>
            <td>${escapeHtml(rupiah(totalBudget))}</td>
            <td>${escapeHtml(rupiah(expense))}</td>
            <td style="${totalBudget - expense < 0 ? 'color:var(--danger)' : ''}">${escapeHtml(rupiah(totalBudget - expense, true))}</td>
          </tr>
        </tbody>
      </table>
      <p class="report-note" style="margin-top:12px">${escapeHtml(t('reportNote'))}</p>
    </section>
  `;
}

/* ---------- View events ---------- */
function bindViewEvents() {
  const search = $('#tx-search');
  if (search) {
    search.addEventListener('input', () => {
      filters.q = search.value;
      renderTxResults();
    });
  }
  const type = $('#tx-filter-type');
  if (type) {
    type.addEventListener('change', () => {
      filters.type = type.value;
      if (filters.category !== 'all') {
        const category = [...CATEGORIES.income, ...CATEGORIES.expense].find((item) => item.key === filters.category);
        if (category && filters.type !== 'all' && !CATEGORIES[filters.type].some((item) => item.key === category.key)) {
          filters.category = 'all';
        }
      }
      renderView();
      $('#tx-search')?.focus();
    });
  }
  const category = $('#tx-filter-category');
  if (category) {
    category.addEventListener('change', () => {
      filters.category = category.value;
      renderTxResults();
    });
  }
  $$('[data-budget]').forEach((input) => {
    input.addEventListener('change', () => {
      const key = input.dataset.budget;
      const next = Math.max(0, Math.round(Number(input.value) || 0));
      data.budgets[key] = next;
      if (saveData()) {
        renderView();
        showToast(t('budgetSaved'));
      }
    });
  });
  if (view === 'transactions') renderTxResults();
}

/* ---------- Dialogs ---------- */
function updateReceiptPreview() {
  const preview = $('#receipt-preview');
  const image = $('#receipt-image');
  if (!preview || !image) return;
  if (receiptDraft) {
    image.src = receiptDraft;
    preview.hidden = false;
  } else {
    image.removeAttribute('src');
    preview.hidden = true;
  }
}

function fillCategoryOptions(type, selected) {
  const select = $('#tx-category');
  if (!select) return;
  const options = CATEGORIES[type] || CATEGORIES.expense;
  select.innerHTML = options.map((category) => `<option value="${escapeHtml(category.key)}"${category.key === selected ? ' selected' : ''}>${escapeHtml(t(category.label))}</option>`).join('');
}

function fillMethodOptions(selected) {
  const select = $('#tx-method');
  if (!select) return;
  select.innerHTML = METHODS.map((method) => `<option value="${escapeHtml(method.key)}"${method.key === selected ? ' selected' : ''}>${escapeHtml(t(method.label))}</option>`).join('');
}

function defaultDialogDate() {
  const today = new Date();
  return monthKey(today) === monthKey(viewMonth) ? toISODate(today) : toISODate(viewMonth);
}

function openTransactionDialog(tx = null) {
  editingId = tx?.id || null;
  receiptDraft = tx?.receipt || null;
  const form = $('#tx-form');
  form.reset();
  const type = tx?.type || 'expense';
  const typeInput = form.querySelector(`input[name="type"][value="${type}"]`);
  if (typeInput) typeInput.checked = true;
  fillCategoryOptions(type, tx?.category);
  fillMethodOptions(tx?.method || 'transfer');
  $('#tx-amount').value = tx ? tx.amount : '';
  $('#tx-date').value = tx?.date || defaultDialogDate();
  $('#tx-desc').value = tx ? descriptionOf(tx) : '';
  $('#tx-dialog-title').textContent = t(tx ? 'editTitle' : 'addTitle');
  $('#tx-submit').textContent = t(tx ? 'saveChanges' : 'saveTransaction');
  $('#tx-submit').dataset.i18n = tx ? 'saveChanges' : 'saveTransaction';
  $('#tx-receipt').value = '';
  updateReceiptPreview();
  const dialog = $('#tx-dialog');
  if (!dialog.open) dialog.showModal();
  requestAnimationFrame(() => {
    $('#tx-amount')?.focus();
    $('#tx-amount')?.select();
  });
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, transactions: data.transactions, budgets: data.budgets }));
    return true;
  } catch {
    showToast(t('storageFull'));
    return false;
  }
}

async function handleReceiptFile(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast(t('receiptError'));
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    showToast(t('receiptTooBig'));
    return;
  }
  try {
    receiptDraft = await compressImage(file);
    updateReceiptPreview();
  } catch {
    showToast(t('receiptError'));
  }
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error('image'));
      image.onload = () => {
        const maxSide = 900;
        const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', .72));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function submitTransaction(event) {
  event.preventDefault();
  const form = $('#tx-form');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const formData = new FormData(form);
  const amount = Math.round(Number(formData.get('amount')) || 0);
  const date = String(formData.get('date') || '');
  const description = String(formData.get('description') || '').trim();
  if (amount <= 0 || !date || description.length < 2) {
    form.reportValidity();
    return;
  }
  const type = String(formData.get('type') || 'expense');
  const category = String(formData.get('category') || 'lain');
  const method = String(formData.get('method') || 'lain');
  const existing = editingId ? data.transactions.find((tx) => tx.id === editingId) : null;
  const previous = existing ? { ...existing } : null;

  if (existing) {
    Object.assign(existing, { type, category, method, amount, date, description, receipt: receiptDraft });
    delete existing.descKey;
  } else {
    data.transactions.push({
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      category,
      method,
      amount,
      date,
      description,
      receipt: receiptDraft
    });
  }

  if (!saveData()) {
    if (existing && previous) Object.assign(existing, previous);
    else data.transactions.pop();
    return;
  }

  const wasEditing = Boolean(existing);
  $('#tx-dialog').close();
  renderView();
  showToast(t(wasEditing ? 'txUpdated' : 'txSaved'));
}

function openConfirm({ title, body, label, callback }) {
  $('#confirm-title').textContent = title;
  $('#confirm-body').textContent = body;
  $('#confirm-action').textContent = label;
  confirmCallback = callback;
  const dialog = $('#confirm-dialog');
  if (!dialog.open) dialog.showModal();
}

function openDeleteDialog(tx) {
  openConfirm({
    title: t('deleteTitle'),
    body: t('deleteBody', { desc: descriptionOf(tx) }),
    label: t('delete'),
    callback: () => {
      data.transactions = data.transactions.filter((item) => item.id !== tx.id);
      if (saveData()) {
        renderView();
        showToast(t('txDeleted'));
      }
    }
  });
}

function openReceiptDialog(tx) {
  const image = $('#receipt-full');
  image.src = tx.receipt;
  image.alt = `${t('receiptTitle')} — ${descriptionOf(tx)}`;
  $('#receipt-title').textContent = t('receiptTitle');
  const dialog = $('#receipt-dialog');
  if (!dialog.open) dialog.showModal();
}

/* ---------- CSV / summary ---------- */
function csvCell(value) {
  const text = String(value ?? '');
  return `"${text.replaceAll('"', '""')}"`;
}

function downloadCsv(txs, filename) {
  const rows = [
    [t('tableDate'), t('tableDescription'), t('tableCategory'), t('tableMethod'), t('type'), t('tableAmount')],
    ...txs.map((tx) => [
      tx.date,
      descriptionOf(tx),
      categoryName(tx.type, tx.category),
      methodName(tx.method),
      t(tx.type),
      tx.amount
    ])
  ];
  const csv = `\ufeff${rows.map((row) => row.map(csvCell).join(',')).join('\r\n')}`;
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t('exportDone'));
}

function summaryText() {
  const txs = monthTransactions();
  const income = sumByType(txs, 'income');
  const expense = sumByType(txs, 'expense');
  const totals = expensesByCategory(txs);
  const top = EXPENSE_CATEGORIES
    .map((category) => ({ ...category, amount: totals[category.key] || 0 }))
    .sort((a, b) => b.amount - a.amount)[0];
  const lines = [
    t('summaryTitle', { month: formatMonth(viewMonth) }),
    '',
    t('summaryLineIncome', { value: rupiah(income) }),
    t('summaryLineExpense', { value: rupiah(expense) }),
    t('summaryLineNet', { value: rupiah(income - expense) }),
    t('summaryLineCount', { count: txs.length })
  ];
  if (top && top.amount > 0) {
    lines.push(t('summaryLineTop', { category: t(top.label), value: rupiah(top.amount) }));
  }
  lines.push('', t('reportNote'));
  return lines.join('\n');
}

async function copySummary() {
  const text = summaryText();
  try {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        showToast(t('summaryCopied'));
        return;
      } catch {}
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.append(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    textarea.remove();
    showToast(copied ? t('summaryCopied') : t('copyFailed'));
  } catch {
    showToast(t('copyFailed'));
  }
}

/* ---------- Misc UI ---------- */
function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function shiftMonth(delta) {
  viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + delta, 1);
  renderView();
  updateChrome();
}

function openMenu() {
  $('#sidebar')?.classList.add('open');
  const scrim = $('#menu-scrim');
  if (scrim) scrim.hidden = false;
  $('#menu-btn')?.setAttribute('aria-expanded', 'true');
  $('#sidebar')?.querySelector('a')?.focus();
}

function closeMenu() {
  $('#sidebar')?.classList.remove('open');
  const scrim = $('#menu-scrim');
  if (scrim) scrim.hidden = true;
  $('#menu-btn')?.setAttribute('aria-expanded', 'false');
}

function resetDemo() {
  openConfirm({
    title: t('resetTitle'),
    body: t('resetBody'),
    label: t('resetConfirm'),
    callback: () => {
      data = seedData();
      saveData();
      viewMonth = startOfMonth(new Date());
      filters = { q: '', type: 'all', category: 'all' };
      renderView();
      updateChrome();
      showToast(t('demoReset'));
    }
  });
}

/* ---------- Global bindings ---------- */
function bindGlobal() {
  $('#prev-month')?.addEventListener('click', () => shiftMonth(-1));
  $('#next-month')?.addEventListener('click', () => shiftMonth(1));
  $('#add-tx')?.addEventListener('click', () => openTransactionDialog());
  $('#reset-demo')?.addEventListener('click', resetDemo);
  $('#menu-btn')?.addEventListener('click', openMenu);
  $('#close-menu')?.addEventListener('click', closeMenu);
  $('#menu-scrim')?.addEventListener('click', closeMenu);
  $('#theme-toggle')?.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('nd-theme', next);
    updateChrome();
  });
  $('#lang-toggle')?.addEventListener('click', () => {
    lang = lang === 'id' ? 'en' : 'id';
    localStorage.setItem('nd-language', lang);
    renderView();
    updateChrome();
  });
  $('#tx-form')?.addEventListener('submit', submitTransaction);
  $('#tx-form')?.addEventListener('change', (event) => {
    if (event.target.name === 'type') fillCategoryOptions(event.target.value);
  });
  $('#tx-receipt')?.addEventListener('change', (event) => {
    handleReceiptFile(event.target.files?.[0]);
  });
  $('#remove-receipt')?.addEventListener('click', () => {
    receiptDraft = null;
    const input = $('#tx-receipt');
    if (input) input.value = '';
    updateReceiptPreview();
  });
  $('#confirm-action')?.addEventListener('click', () => {
    const callback = confirmCallback;
    confirmCallback = null;
    $('#confirm-dialog')?.close();
    if (callback) callback();
  });

  document.addEventListener('click', (event) => {
    const close = event.target.closest('[data-close-dialog]');
    if (close) {
      close.closest('dialog')?.close();
      return;
    }
    const action = event.target.closest('[data-action]');
    if (!action) return;
    const name = action.dataset.action;
    if (name === 'add') openTransactionDialog();
    else if (name === 'edit') {
      const tx = data.transactions.find((item) => item.id === action.dataset.id);
      if (tx) openTransactionDialog(tx);
    } else if (name === 'delete') {
      const tx = data.transactions.find((item) => item.id === action.dataset.id);
      if (tx) openDeleteDialog(tx);
    } else if (name === 'receipt') {
      const tx = data.transactions.find((item) => item.id === action.dataset.id);
      if (tx?.receipt) openReceiptDialog(tx);
    } else if (name === 'export-csv') {
      downloadCsv(filteredTransactions(), `hamm-${monthKey(viewMonth)}.csv`);
    } else if (name === 'export-month') {
      downloadCsv(monthTransactions(), `hamm-${monthKey(viewMonth)}.csv`);
    } else if (name === 'copy-summary') {
      copySummary();
    } else if (name === 'print') {
      window.print();
    } else if (name === 'clear-filters') {
      filters = { q: '', type: 'all', category: 'all' };
      renderView();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('hashchange', () => {
    const next = location.hash.slice(1);
    view = VIEWS.includes(next) ? next : 'overview';
    renderView();
    updateChrome();
    closeMenu();
    $('#main')?.focus({ preventScroll: true });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      data = loadData();
      renderView();
    }
  });
}

/* ---------- Boot ---------- */
function boot() {
  data = loadData();
  const hashView = location.hash.slice(1);
  view = VIEWS.includes(hashView) ? hashView : 'overview';
  if (!VIEWS.includes(hashView)) history.replaceState(null, '', '#overview');
  bindGlobal();
  updateChrome();
  renderView();
  document.body.classList.add('ready');
}

boot();
