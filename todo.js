const input = document.getElementById("input-tugas");
const tombol = document.getElementById("tombol-simpan");
const daftar = document.getElementById("daftar");

// Format baru tiap tugas: { teks: "Belajar JS", selesai: false }
// Jika ada data lama berupa string, kita ubah otomatis agar tetap aman
const dataMentah = JSON.parse(localStorage.getItem("daftarTugas")) || [];
const tugas = dataMentah.map((item) =>
  typeof item === "string" ? { teks: item, selesai: false } : item
);

function simpanData() {
  localStorage.setItem("daftarTugas", JSON.stringify(tugas));
}

function tambahTugas() {
  const nilai = input.value.trim();
  if (nilai === "") return;

  tugas.push({ teks: nilai, selesai: false });
  input.value = "";
  simpanData();
  tampilkan();
  input.focus();
}

function tampilkan() {
  daftar.innerHTML = "";

  for (let i = 0; i < tugas.length; i++) {
    const item = document.createElement("li");

    const teks = document.createElement("span");
    teks.textContent = tugas[i].teks;
    teks.style.cursor = "pointer";

    if (tugas[i].selesai) {
      teks.style.textDecoration = "line-through";
      teks.style.opacity = "0.6";
    }

    teks.addEventListener("click", function () {
      tugas[i].selesai = !tugas[i].selesai;
      simpanData();
      tampilkan();
    });

    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.addEventListener("click", function () {
      tugas.splice(i, 1);
      simpanData();
      tampilkan();
    });

    item.appendChild(teks);
    item.appendChild(hapus);
    daftar.appendChild(item);
  }
}

tombol.addEventListener("click", tambahTugas);

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    tambahTugas();
  }
});

tampilkan();