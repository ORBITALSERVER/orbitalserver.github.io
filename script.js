// Pengaturan yang boleh diubah pemilik.
// Isi DISCORD_URL dengan link undangan Discord. Kalau kosong, tombol Discord tampil nonaktif.
const DISCORD_URL = "https://discord.gg/5JN6AxZH5";

const CATEGORIES = [
  { id: "ai", nama: "AI Projects" },
  { id: "whatsapp-bots", nama: "WhatsApp Bots" },
  { id: "discord-bots", nama: "Discord Bots" },
  { id: "scripts", nama: "Scripts" },
  { id: "tools", nama: "Programming Tools" },
  { id: "lainnya", nama: "Other Projects" }
];

// Tambah proyek baru di sini. Hanya isi data yang benar-benar ada.
const PROJECTS = [
  { id: "tata-surya", nama: "Tata Surya Mini", kategori: "lainnya",
    ringkas: "Jelajahi tata surya interaktif di HP.",
    deskripsi: "Simulasi planet dan bulan dalam Bahasa Indonesia.",
    fungsi: ["Geser dan cubit untuk zoom", "Atur kecepatan orbit", "Baca info planet"],
    status: "Aktif", pengembang: "ORBITAL SERVER", link: "tatasurya3d.html?v=5",
    featured: true, tanggal: "2026-12-30" },
  // Belum ada proyek yang dipublikasikan. Contoh format satu proyek (hapus tanda // untuk memakai):
  // {
  //   id: "nama-proyek", nama: "Nama Proyek", kategori: "tools",
  //   ringkas: "Satu kalimat singkat.", deskripsi: "Penjelasan lebih panjang.",
  //   fungsi: ["Fungsi 1", "Fungsi 2"], status: "Aktif", pengembang: "Nama",
  //   featured: true, tanggal: "2026-12-18"
  // }
];

const $ = (s) => document.querySelector(s);
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).nama || "Lainnya";
let aktifKat = "semua";
let kata = "";

function esc(t) { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; }

function setupDiscord() {
  document.querySelectorAll(".js-discord").forEach((a) => {
    if (DISCORD_URL) { a.href = DISCORD_URL; }
    else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.title = "Link Discord belum diisi"; }
  });
}

function matches(p) {
  const okKat = aktifKat === "semua" || p.kategori === aktifKat;
  const q = kata.trim().toLowerCase();
  const okCari = !q || (p.nama + " " + p.ringkas + " " + catName(p.kategori)).toLowerCase().includes(q);
  return okKat && okCari;
}

function cardHTML(p) {
  return '<article class="card"><span class="tag">' + esc(catName(p.kategori)) + "</span><h3>" + esc(p.nama) +
    "</h3><p>" + esc(p.ringkas) + '</p><a class="btn" href="#proyek-' + p.id + '">Lihat profil</a></article>';
}

function renderList(el, list, kosong) {
  el.innerHTML = list.length ? list.map(cardHTML).join("") : '<p class="empty">' + kosong + "</p>";
}

function renderChips() {
  const semua = [{ id: "semua", nama: "Semua" }].concat(CATEGORIES);
  $("#chips").innerHTML = semua.map((c) => {
    const n = c.id === "semua" ? PROJECTS.length : PROJECTS.filter((p) => p.kategori === c.id).length;
    return '<button class="chip" type="button" data-k="' + c.id + '" aria-pressed="' + (c.id === aktifKat) + '">' + esc(c.nama) + "<small>" + n + "</small></button>";
  }).join("");
}

function renderHome() {
  const cocok = PROJECTS.filter(matches);
  renderList($("#featured"), cocok.filter((p) => p.featured), "Proyek unggulan segera hadir.");
  const terbaru = cocok.slice().sort((a, b) => (b.tanggal || "").localeCompare(a.tanggal || ""));
  renderList($("#latest"), terbaru, "Proyek pertama segera hadir. Gabung Discord untuk kabar terbaru.");
}

function renderProfile(p) {
  const el = $("#profil");
  el.innerHTML =
    '<a class="btn back" href="#beranda">&larr; Kembali</a>' +
    '<div class="p-head"><div class="p-logo" aria-hidden="true">' + esc(p.nama.slice(0, 2).toUpperCase()) + "</div><div><span class=\"tag\">" +
    esc(catName(p.kategori)) + "</span><h2>" + esc(p.nama) + "</h2></div></div>" +
    "<p>" + esc(p.deskripsi) + "</p><h2>Fungsi dan kegunaan</h2><ul>" + p.fungsi.map((f) => "<li>" + esc(f) + "</li>").join("") + "</ul>" +
    '<dl class="meta"><div><dt>Status</dt><dd class="ok">' + esc(p.status) + "</dd></div>" +
    "<div><dt>Pengembang</dt><dd>" + esc(p.pengembang) + "</dd></div>" +
    '<div><dt>Rating</dt><dd><span class="stars" aria-hidden="true">&#9734;&#9734;&#9734;&#9734;&#9734;</span> segera hadir</dd></div></dl>' +
    (p.link ? '<a class="btn" href="' + p.link + '">Buka simulasi</a> ' : "") +
    '<a class="btn btn-solid js-discord" href="#" target="_blank" rel="noopener">Join Discord untuk resource</a>';
  setupDiscord();
}

function route() {
  const h = location.hash.replace("#", "");
  const m = h.match(/^proyek-([a-z0-9-]+)$/);
  const p = m && PROJECTS.find((x) => x.id === m[1]);
  const prof = $("#profil");
  document.querySelectorAll("main > section:not(#profil)").forEach((s) => { s.hidden = !!p; });
  if (p) { renderProfile(p); prof.hidden = false; window.scrollTo(0, 0); }
  else { prof.hidden = true; if (h) { const t = document.getElementById(h); if (t) t.scrollIntoView(); } }
  document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("on", a.dataset.nav === h));
}

document.addEventListener("click", (e) => {
  const c = e.target.closest(".chip");
  if (c) { aktifKat = c.dataset.k; renderChips(); renderHome(); }
  const d = e.target.closest(".js-discord");
  if (d && d.getAttribute("aria-disabled") === "true") e.preventDefault();
});
$("#cari").addEventListener("input", (e) => { kata = e.target.value; renderHome(); });
window.addEventListener("hashchange", route);

setupDiscord(); renderChips(); renderHome(); route();
