// js/ui.js - render kartu produk dan pengelolaan empat state (DOM modern)
const KELAS_STATUS = {
  loading: "status alert alert-info",
  empty: "status alert alert-secondary",
  success: "status alert alert-success",
  error: "status alert alert-danger",
};

export function aturStatus(elemen, pesan, state) {
  elemen.className = KELAS_STATUS[state] || "status alert alert-info";
  elemen.textContent = pesan;
  elemen.dataset.state = state;
  elemen.setAttribute("aria-live", state === "error" ? "assertive" : "polite");
}

export function bersihkanGrid(elemen) {
  elemen.replaceChildren();
}

export function kartuProduk(produk, template, saatDetail) {
  const frag = template.content.cloneNode(true);
  const kolom = frag.querySelector(".col-md-6");
  const kartu = frag.querySelector(".produk");

  kartu.dataset.id = String(produk.id);
  frag.querySelector(".card-title").textContent = produk.nama;
  frag.querySelector(".kategori").textContent = produk.kategori;
  frag.querySelector(".card-text").textContent =
    `Harga: Rp${produk.harga.toLocaleString("id-ID")} • Kategori ${produk.kategori}`;

  const tombol = frag.querySelector(".detail");
  tombol.addEventListener("click", () => saatDetail(produk));

  return kolom;
}

export function sembunyikanDaftarStatik(elemen) {
  elemen.classList.add("d-none");
}
