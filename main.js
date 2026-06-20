/**
 * ========================================================
 * Expense Tracker App — main.js
 * ========================================================
 * Tulis seluruh kode JavaScript kamu di sini.
 */

// TODO [Basic] Buat variabel array untuk menyimpan semua data transaksi, contoh: let transactions = []
// TODO [Basic] Buat fungsi untuk menghasilkan ID unik secara otomatis, contoh: gunakan +new Date()

/**
 * ========================================================
 * Kriteria 1: Memanipulasi DOM untuk Form dan Daftar Transaksi
 * ========================================================
 */
// TODO [Basic] Ambil elemen kontainer incomeList dan expenseList dari DOM

/**
 * TODO [Basic]:
 * Buat fungsi untuk menampilkan (render) semua transaksi ke layar:
 *  - Kosongkan kontainer terlebih dahulu sebelum mengisi ulang
 *  - Gunakan perulangan, buat setiap elemen kartu dengan document.createElement()
 *  - Pastikan setiap elemen memiliki atribut data-testid yang sesuai (lihat panduan di rubrik)
 *  - Masukkan kartu ke kontainer yang tepat: income → incomeList, expense → expenseList
 */

// TODO [Basic] Tambahkan event listener 'submit' pada form, panggil e.preventDefault() di dalamnya
// TODO [Basic] Di dalam handler submit, ambil nilai input lalu tambahkan sebagai objek transaksi baru ke array

/**
 * TODO [Skilled]:
 * Tambahkan validasi input sebelum menyimpan data:
 *  - Tampilkan alert() dan hentikan proses jika judul kosong
 *  - Tampilkan alert() dan hentikan proses jika nominal kurang dari 1
 */

/**
 * TODO [Advanced]:
 * Setiap kali data transaksi berubah, perbarui Panel Dasbor:
 *  - Hitung total pemasukan, total pengeluaran, dan saldo (pemasukan - pengeluaran)
 *  - Tampilkan hasilnya ke elemen yang sesuai di HTML
 */

/**
 * ========================================================
 * Kriteria 2: Mengelola Penyimpanan Data (Web Storage API)
 * ========================================================
 */
/**
 * TODO [Basic]:
 * Data transaksi disimpan ke localStorage menggunakan JSON.stringify(), dan dimuat kembali saat halaman dibuka menggunakan JSON.parse().
 *  - Tombol "Hapus" berfungsi: transaksi yang dihapus langsung hilang dari layar dan dari localStorage.
 */

/**
 * TODO [Skilled]:
 * Tombol "Edit" berfungsi: saat ditekan, formulir (#transactionForm) secara otomatis terisi dengan data transaksi yang dipilih.
 *  - Pengguna dapat mengubah data lalu menyimpan perubahan.
 *  - Formulir kembali ke mode "Tambah" setelah pembaruan selesai.
 */

/**
 * TODO [Advanced]:
 * Gunakan Custom Event sebagai penghubung antara perubahan data dan pembaruan tampilan:
 *  - Kirim sinyal dengan document.dispatchEvent(new Event('transaction:updated')) setiap kali data berubah
 *  - Pasang satu listener untuk event tersebut yang memanggil fungsi render dan update dasbor
 */

/**
 * ========================================================
 * Kriteria 3: Fitur Interaktif (Pindah Kategori dan Pencarian)
 * ========================================================
 */
/**
 * TODO [Basic]:
 * Tambahkan tombol "Ubah Tipe" pada setiap kartu transaksi:
 *  - Saat diklik, ubah tipe transaksi: 'income' → 'expense' atau 'expense' → 'income'
 *  - Simpan perubahan ke localStorage dan perbarui tampilan
 */

/**
 * TODO [Skilled]:
 * Tambahkan event listener 'input' pada kolom pencarian:
 *  - Filter array transaksi berdasarkan kecocokan kata kunci dengan judul transaksi
 *  - Tampilkan hanya transaksi yang judulnya mengandung kata kunci tersebut
 */

/**
 * TODO [Advanced]:
 * Pastikan fitur pencarian berjalan dengan baik di semua kondisi:
 *  - Saat kolom pencarian dikosongkan, tampilkan kembali seluruh daftar transaksi
 */
/**
 * ========================================================
 * Expense Tracker App — main.js
 * ========================================================
 */

// --------------------------------------------------------
// DATA & ID GENERATOR
// --------------------------------------------------------
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function generateId() {
  return +new Date();
}

// --------------------------------------------------------
// Kriteria 1: Manipulasi DOM
// --------------------------------------------------------
const incomeList = document.getElementById("incomeList");
const expenseList = document.getElementById("expenseList");

const balanceEl = document.querySelector(".tracker-summary__balance-amount");
const incomeSumEl = document.querySelector(
  ".tracker-summary__stat-amount--income",
);
const expenseSumEl = document.querySelector(
  ".tracker-summary__stat-amount--expense",
);

const transactionForm = document.getElementById("transactionForm");
const titleInput = document.getElementById("transactionFormTitleInput");
const amountInput = document.getElementById("transactionFormAmountInput");
const dateInput = document.getElementById("transactionFormDateInput");
const typeSelect = document.getElementById("transactionFormTypeSelect");
const submitBtn = document.querySelector(
  '[data-testid="transactionFormSubmitButton"]',
);

const searchInput = document.getElementById("searchTransactionFormTitleInput");
const searchForm = document.getElementById("searchTransactionForm");

// ID transaksi yang sedang diedit (null = mode tambah)
let editingId = null;

// --- Format Rupiah ---
function formatRupiah(amount) {
  return "Rp" + amount.toLocaleString("id-ID");
}

// --- Format Tanggal (YYYY-MM-DD → DD MMM YYYY) ---
function formatDate(dateStr) {
  if (!dateStr) return "-";
  const [year, month, day] = dateStr.split("-");
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agt",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  return `${parseInt(day)} ${months[parseInt(month) - 1]} ${year}`;
}

// --- Render Transaksi ---
function renderTransactions(keyword = "") {
  incomeList.innerHTML = "";
  expenseList.innerHTML = "";

  const filtered = transactions.filter((t) =>
    t.title.toLowerCase().includes(keyword.toLowerCase()),
  );

  filtered.forEach((t) => {
    const card = createCard(t);
    if (t.type === "income") {
      incomeList.appendChild(card);
    } else {
      expenseList.appendChild(card);
    }
  });
}

// --- Buat Elemen Kartu (sesuai class CSS style.css) ---
function createCard(transaction) {
  // Wrapper
  const item = document.createElement("div");
  item.setAttribute("data-testid", "transactionItem");
  item.classList.add("tracker-transaction-item");

  // Icon
  const icon = document.createElement("div");
  icon.classList.add(
    "tracker-transaction-item__icon",
    `tracker-transaction-item__icon--${transaction.type}`,
  );
  icon.textContent = transaction.type === "income" ? "💰" : "💸";

  // Detail (title + date)
  const detail = document.createElement("div");
  detail.classList.add("tracker-transaction-item__detail");

  const titleEl = document.createElement("h3");
  titleEl.setAttribute("data-testid", "transactionItemTitle");
  titleEl.classList.add("tracker-transaction-item__title");
  titleEl.textContent = transaction.title;

  const dateEl = document.createElement("p");
  dateEl.setAttribute("data-testid", "transactionItemDate");
  dateEl.classList.add("tracker-transaction-item__date");
  dateEl.textContent = "Tanggal: " + transaction.date;

  detail.appendChild(titleEl);
  detail.appendChild(dateEl);

  // Right (amount + type + actions)
  const right = document.createElement("div");
  right.classList.add("tracker-transaction-item__right");

  const amountEl = document.createElement("p");
  amountEl.setAttribute("data-testid", "transactionItemAmount");
  amountEl.classList.add(
    "tracker-transaction-item__amount",
    `tracker-transaction-item__amount--${transaction.type}`,
  );
  amountEl.textContent = "Nominal: " + formatRupiah(transaction.amount);

  const typeEl = document.createElement("p");
  typeEl.setAttribute("data-testid", "transactionItemType");
  typeEl.classList.add("tracker-transaction-item__date"); // reuse muted style
  typeEl.textContent =
    "Tipe: " + (transaction.type === "income" ? "Pemasukan" : "Pengeluaran");

  // Action buttons
  const actions = document.createElement("div");
  actions.classList.add("tracker-transaction-item__actions");

  const editTypeBtn = document.createElement("button");
  editTypeBtn.setAttribute("data-testid", "transactionItemEditTypeButton");
  editTypeBtn.classList.add("tracker-transaction-item__btn");
  editTypeBtn.textContent = "Ubah Tipe";
  editTypeBtn.addEventListener("click", () => handleEditType(transaction.id));

  const deleteBtn = document.createElement("button");
  deleteBtn.setAttribute("data-testid", "transactionItemDeleteButton");
  deleteBtn.classList.add("tracker-transaction-item__btn");
  deleteBtn.textContent = "Hapus";
  deleteBtn.addEventListener("click", () => handleDelete(transaction.id));

  actions.appendChild(editTypeBtn);
  actions.appendChild(deleteBtn);

  right.appendChild(amountEl);
  right.appendChild(typeEl);
  right.appendChild(actions);

  // Susun kartu
  item.appendChild(icon);
  item.appendChild(detail);
  item.appendChild(right);

  return item;
}

// --- Update Dasbor ---
function updateDashboard() {
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  balanceEl.textContent = formatRupiah(balance);
  incomeSumEl.textContent = formatRupiah(totalIncome);
  expenseSumEl.textContent = formatRupiah(totalExpense);
}

// --------------------------------------------------------
// Kriteria 2: Web Storage + Edit Form
// --------------------------------------------------------
function saveToStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function handleDelete(id) {
  transactions = transactions.filter((t) => t.id !== id);
  saveToStorage();
  document.dispatchEvent(new Event("transaction:updated"));
}

function handleEditType(id) {
  const t = transactions.find((t) => t.id === id);
  if (!t) return;
  t.type = t.type === "income" ? "expense" : "income";
  saveToStorage();
  document.dispatchEvent(new Event("transaction:updated"));
}

function resetForm() {
  editingId = null;
  transactionForm.reset();
  submitBtn.textContent = "Simpan";
}

transactionForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;
  const type = typeSelect.value;

  // Validasi (Skilled)
  if (!title) {
    alert("Keterangan tidak boleh kosong!");
    return;
  }
  if (amount < 1) {
    alert("Nominal harus lebih dari 0!");
    return;
  }

  if (editingId !== null) {
    // Mode Update (Skilled)
    const index = transactions.findIndex((t) => t.id === editingId);
    if (index !== -1) {
      transactions[index] = { id: editingId, title, amount, date, type };
    }
  } else {
    // Mode Tambah
    transactions.push({ id: generateId(), title, amount, date, type });
  }

  saveToStorage();
  resetForm();
  document.dispatchEvent(new Event("transaction:updated"));
});

// --------------------------------------------------------
// Kriteria 3: Pencarian
// --------------------------------------------------------
searchInput.addEventListener("input", function () {
  renderTransactions(searchInput.value);
});

searchForm.addEventListener("submit", function (e) {
  e.preventDefault();
  renderTransactions(searchInput.value);
});

// --------------------------------------------------------
// Custom Event: transaction:updated (Advanced)
// --------------------------------------------------------
document.addEventListener("transaction:updated", function () {
  renderTransactions(searchInput.value);
  updateDashboard();
});

// --------------------------------------------------------
// INIT
// --------------------------------------------------------
document.dispatchEvent(new Event("transaction:updated"));
