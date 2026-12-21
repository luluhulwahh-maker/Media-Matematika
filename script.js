// TUNGGU HALAMAN SIAP
document.addEventListener("DOMContentLoaded", function() {
  const awalMain = document.getElementById("mainPage");
  if (awalMain) awalMain.style.display = "none";

  // 1. CARI TOMBOL MASUK DARI TULISANNYA
  const semuaTombol = document.querySelectorAll("button");
  let tombolMasuk = null;

  semuaTombol.forEach(function(btn) {
    if (btn.textContent.trim() === "Masuk") {
      tombolMasuk = btn;
    }
  });

  if (tombolMasuk) {
   tombolMasuk.addEventListener("click", function(e) {
  e.preventDefault();
  const inputNama = document.getElementById("inputNama");
  const nama = inputNama ? inputNama.value : "Teman";
  const namaSiswa = document.getElementById("namaSiswa");
  if (namaSiswa) namaSiswa.textContent = nama;

  const halamanLogin = document.getElementById("loginPage");
  if (halamanLogin) halamanLogin.style.display = "none";

  const mainPage = document.getElementById("mainPage");
  if (mainPage) {
    mainPage.classList.remove("hidden");
    mainPage.style.display = "block";
  }

  ["materi", "nilai", "kuis", "video", "pasangkan"].forEach(function(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
});
  }

 // 2. TOMBOL MENU (Beranda, Materi, dll)
document.querySelectorAll("button").forEach(function(btn) {
  const teks = btn.textContent.trim();
  if (teks.includes("Beranda")) btn.onclick = () => pindah("beranda");
  if (teks.includes("Materi Bilangan")) btn.onclick = () => pindah("materi");
  if (teks.includes("Nilai Tempat")) btn.onclick = () => pindah("nilai");
  if (teks.includes("Kuis")) btn.onclick = () => pindah("kuis");
  if (teks.includes("Video")) btn.onclick = () => pindah("video");
  if (teks.includes("Pasangkan")) btn.onclick = () => pindah("pasangkan");
});

function pindah(id) {
  ["beranda", "materi", "nilai", "kuis", "video", "pasangkan"].forEach(function(nama) {
    const s = document.getElementById(nama);
    if (s) { s.classList.add("hidden"); s.style.display = "none"; }
  });
  const target = document.getElementById(id);
  if (target) { target.classList.remove("hidden"); target.style.display = "block"; }
}

  // 3. ANGKA 1-100
  function angkaKeKata(n) {
    const satuan = ["", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas"];
    if (n === 100) return "Seratus";
    if (n < 12) return satuan[n];
    if (n < 20) return satuan[n - 10] + " Belas";
    if (n < 100) {
      const puluh = Math.floor(n / 10);
      const sisa = n % 10;
      let hasil = satuan[puluh] + " Puluh";
      if (sisa !== 0) hasil += " " + satuan[sisa];
      return hasil;
    }
    return "";
  }

  const grid = document.getElementById("gridAngka");
  const angkaBesarEl = document.getElementById("angkaBesar");
  const namaAngkaEl = document.getElementById("namaAngka");

  if (grid) {
    grid.innerHTML = "";
    for (let i = 1; i <= 100; i++) {
      const btn = document.createElement("button");
      btn.textContent = i;
      btn.className = "kartu-angka";
      btn.addEventListener("click", function() {
        document.querySelectorAll(".kartu-angka").forEach(b => b.classList.remove("aktif"));
        btn.classList.add("aktif");
        if (angkaBesarEl) angkaBesarEl.textContent = i;
        if (namaAngkaEl) namaAngkaEl.textContent = i + " = " + angkaKeKata(i);
      });
      grid.appendChild(btn);
    }
  }
});
// NILAI TEMPAT
function tampilNilaiTempat() {
  const input = document.getElementById("inputNilai");
  let angka = parseInt(input.value);
  if (isNaN(angka)) angka = 47;
  if (angka < 10 || angka > 99) {
    alert("Ketik angka 10 sampai 99 ya!");
    return;
  }

  const puluhan = Math.floor(angka / 10);
  const satuan = angka % 10;

  document.getElementById("kalimatNilai").textContent = angka + " = " + puluhan + " Puluhan + " + satuan + " Satuan";
  document.getElementById("angkaPuluhan").textContent = puluhan;
  document.getElementById("angkaSatuan").textContent = satuan;

  const kotakP = document.getElementById("kotakPuluhan");
  const kotakS = document.getElementById("kotakSatuan");
  kotakP.innerHTML = "";
  kotakS.innerHTML = "";

  for (let i = 0; i < puluhan; i++) {
    const div = document.createElement("div");
    div.className = "blok-puluhan";
    div.textContent = "10";
    kotakP.appendChild(div);
  }
  for (let i = 0; i < satuan; i++) {
    const div = document.createElement("div");
    div.className = "dot-satuan";
    div.textContent = "1";
    kotakS.appendChild(div);
  }
}

// Cuma berubah kalau tekan Enter, bukan pas ngetik
const inputNilai = document.getElementById("inputNilai");
if (inputNilai) inputNilai.addEventListener("change", tampilNilaiTempat);
// KUIS
const daftarSoal = [
  { soal: "Angka 25 dibaca...?", pilihan: ["Dua Puluh Lima", "Dua Lima", "Lima Puluh Dua"], benar: 0 },
  { soal: "85 = ... Puluhan + ... Satuan", pilihan: ["8 Puluhan + 5 Satuan", "5 Puluhan + 8 Satuan", "8 Puluhan + 8 Satuan"], benar: 0 },
  { soal: "Angka 100 dibaca...?", pilihan: ["Sepuluh", "Seratus", "Satu Ratus Puluh"], benar: 1 },
  { soal: "7 Puluhan + 3 Satuan = ...", pilihan: ["37", "73", "70"], benar: 1 },
  { soal: "Yang mana yang lebih besar?", pilihan: ["45", "32", "28"], benar: 0 },
  { soal: "9 Puluhan + 1 Satuan = ...?", pilihan: ["91", "19", "90"], benar: 0 },
  { soal: "Angka 60 dibaca...?", pilihan: ["Enam Puluh", "Enam Nol", "Enam Belas"], benar: 0 },{ soal: "Angka 42 dibaca...?", pilihan: ["Empat Puluh Dua", "Empat Dua", "Dua Puluh Empat"], benar: 0 },
  { soal: "91 = ... Puluhan + ... Satuan", pilihan: ["9 Puluhan + 1 Satuan", "1 Puluhan + 9 Satuan", "9 Satuan + 1 Puluhan"], benar: 0 },
  { soal: "Angka 37 dibaca...?", pilihan: ["Tiga Puluh Tujuh", "Tiga Tujuh", "Tujuh Puluh Tiga"], benar: 0 },

];

let nomorSoalSekarang = 0;
let skor = 0;
let sudahJawab = false;

function tampilSoal() {
  sudahJawab = false;
  const data = daftarSoal[nomorSoalSekarang];
  document.getElementById("nomorSoal").textContent = nomorSoalSekarang + 1;
  document.getElementById("skorKuis").textContent = skor;
  document.getElementById("teksSoal").textContent = data.soal;
  document.getElementById("pesanKuis").textContent = "";
  document.getElementById("btnSoalBerikut").classList.add("hidden");
  document.getElementById("btnUlangKuis").classList.add("hidden");

  const wadah = document.getElementById("pilihanKuis");
  wadah.innerHTML = "";
  data.pilihan.forEach(function(pil, index) {
    const btn = document.createElement("button");
    btn.className = "tombol-pilihan";
    btn.textContent = pil;
    btn.addEventListener("click", function() {
      if (sudahJawab) return;
      sudahJawab = true;
      if (index === data.benar) {
        btn.classList.add("benar");
        skor += 10;
        document.getElementById("pesanKuis").textContent = "🎉 BENAR! Hebat!";
        document.getElementById("skorKuis").textContent = skor;
      } else {
        btn.classList.add("salah");
        document.getElementById("pesanKuis").textContent = "😅 Belum tepat, coba lagi di soal berikutnya!";
        // Tunjukkan yang benar
        wadah.children[data.benar].classList.add("benar");
      }
      if (nomorSoalSekarang < daftarSoal.length - 1) {
        document.getElementById("btnSoalBerikut").classList.remove("hidden");
      } else {
        document.getElementById("pesanKuis").textContent += " Selesai! Skor akhir: " + skor;
        document.getElementById("btnUlangKuis").classList.remove("hidden");
      }
    });
    wadah.appendChild(btn);
  });
}

const btnBerikut = document.getElementById("btnSoalBerikut");
if (btnBerikut) btnBerikut.addEventListener("click", function() {
  nomorSoalSekarang++;
  tampilSoal();
});

const btnUlang = document.getElementById("btnUlangKuis");
if (btnUlang) btnUlang.addEventListener("click", function() {
  nomorSoalSekarang = 0;
  skor = 0;
  tampilSoal();
});

// Jalankan pertama kali
tampilSoal();

function tampilHalaman(nama) {
  // Sembunyiin SEMUA dulu paksa pakai style langsung
  document.querySelectorAll('.halaman').forEach(function(h) {
    h.style.display = 'none';
    h.classList.add('hidden');
  });
  // Tampilin yang dipilih aja
  var yangDipilih = document.getElementById(nama);
  if (yangDipilih) {
    yangDipilih.style.display = 'block';
    yangDipilih.classList.remove('hidden');
  }
  window.scrollTo(0, 0);
}

// Pas pertama buka, langsung tampil Materi aja
document.addEventListener('DOMContentLoaded', function() {
  tampilHalaman('materi');
});
function bacakan(teks){
  let suara = new SpeechSynthesisUtterance(teks);
  suara.lang = 'id-ID';
  suara.rate = 0.8;
  speechSynthesis.speak(suara);
}
// Buat angka 6 sampai 100 otomatis
function terbilang(n){
  let satuan = ["", "satu","dua","tiga","empat","lima","enam","tujuh","delapan","sembilan","sepuluh","sebelas"];
  if(n < 12) return satuan[n];
  if(n < 20) return satuan[n-10] + " belas";
  if(n < 100) {
    let puluhan = Math.floor(n/10);
    let sisa = n % 10;
    return satuan[puluhan] + " puluh" + (sisa ? " " + satuan[sisa] : "");
  }
  if(n == 100) return "seratus";
}

let tempat = document.getElementById('angkaOtomatis');
if(tempat){
  for(let i=6; i<=100; i++){
    let nama = terbilang(i);
    tempat.innerHTML += `
    <div style="background:white; padding:10px; border-radius:15px; width:110px; border:3px solid #87CEEB; text-align:center;">
      <div style="font-size:45px; font-weight:bold;">${i}</div>
      <div style="font-size:18px; font-weight:bold;">${nama.toUpperCase()}</div>
      <button style="font-size:16px; padding:8px 12px;" onclick="bacakan('${nama}')">🔊 Dengar</button>
    </div>`;
  }
}
// --- GAME PASANGKAN ---
let pilihPasang = null;
let skorPasang = 0;

document.querySelectorAll('#pasangkan .kartu').forEach(k => {
  k.addEventListener('click', () => {
    if (k.classList.contains('benar')) return;
    if (!pilihPasang) {
      pilihPasang = k;
      k.classList.add('pilih');
    } else if (pilihPasang === k) {
      k.classList.remove('pilih');
      pilihPasang = null;
    } else {
      if (pilihPasang.dataset.pasang === k.dataset.pasang) {
        pilihPasang.classList.remove('pilih');
        pilihPasang.classList.add('benar');
        k.classList.add('benar');
        skorPasang += 10;
        document.getElementById('skorPasang').textContent = skorPasang;
        document.getElementById('pesanPasang').textContent = 'Hebat! Benar! 🎉';
        if (typeof bacakan === 'function') bacakan('Hebat! Benar!');
        pilihPasang = null;
        if (skorPasang === 40) {
          document.getElementById('pesanPasang').textContent = 'Kamu Hebat! Semua Pasangan Ketemu! 🏆';
        }
      } else {
        document.getElementById('pesanPasang').textContent = 'Yah, belum pas. Coba lagi ya!';
        pilihPasang.classList.remove('pilih');
        pilihPasang = null;
      }
    }
  });
});

function ulangPasang() {
  skorPasang = 0;
  pilihPasang = null;
  document.getElementById('skorPasang').textContent = '0';
  document.getElementById('pesanPasang').textContent = 'Ayo mulai!';
  document.querySelectorAll('#pasangkan .kartu').forEach(k => k.classList.remove('pilih', 'benar'));
}