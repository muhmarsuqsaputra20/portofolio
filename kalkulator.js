const input1 = document.getElementById("angka1");
const input2 = document.getElementById("angka2");
const hasil = document.getElementById("hasil");

function hitung(operator) {
  const a = Number(input1.value);
  const b = Number(input2.value);
  let nilai;

  if (operator === "+") {
    nilai = a + b;
  } else if (operator === "-") {
    nilai = a - b;
  } else if (operator === "*") {
    nilai = a * b;
  } else if (b === 0) {
    nilai = "tidak bisa dibagi 0";
  } else {
    nilai = a / b;
  }

  hasil.textContent = "Hasil: " + nilai;
}

document.getElementById("tombol-tambah").addEventListener("click", () => hitung("+"));
document.getElementById("tombol-kurang").addEventListener("click", () => hitung("-"));
document.getElementById("tombol-kali").addEventListener("click", () => hitung("*"));
document.getElementById("tombol-bagi").addEventListener("click", () => hitung("/"));