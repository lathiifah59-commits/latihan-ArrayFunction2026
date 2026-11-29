
const nilaiPraktik = [80, 70, 90, 65, 75, 85];
const batasTuntas = 75;

// Function menampilkan nilai
function tampilkanNilai(nilai) {
    console.log("=== NILAI PRAKTIK SISWA ===");

    for (let i = 0; i < nilai.length; i++) {
        console.log("Siswa " + (i + 1) + ": " + nilai[i]);
    }
}

// Function menghitung rata-rata
function hitungRataRata(nilai) {
    if (nilai.length === 0) {
        return 0;
    }

    let total = 0;

    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i];
    }

    return total / nilai.length;
}

// Function menghitung jumlah siswa tuntas
function hitungJumlahTuntas(nilai, batas) {
    let jumlahTuntas = 0;

    for (let i = 0; i < nilai.length; i++) {
        if (nilai[i] >= batas) {
            jumlahTuntas++;
        }
    }

    return jumlahTuntas;
}

// Menampilkan nilai
tampilkanNilai(nilaiPraktik);

// Menghitung rekapitulasi
const jumlahSiswa = nilaiPraktik.length;
const rataRata = hitungRataRata(nilaiPraktik);
const jumlahTuntas = hitungJumlahTuntas(
    nilaiPraktik,
    batasTuntas
);

const jumlahBelumTuntas = jumlahSiswa - jumlahTuntas;

console.log("\n=== REKAPITULASI ===");
console.log("Jumlah Siswa: " + jumlahSiswa);
console.log("Nilai Rata-rata: " + rataRata);
console.log("Jumlah Tuntas: " + jumlahTuntas);
console.log("Jumlah Belum Tuntas: " + jumlahBelumTuntas);

// Pengujian nilai
console.log("\n=== PENGUJIAN NILAI ===");

const nilaiUji = [60, 65, 70, 80, 90];

const rataUji = hitungRataRata(nilaiUji);
const tuntasUji = hitungJumlahTuntas(
    nilaiUji,
    batasTuntas
);

const belumTuntasUji = nilaiUji.length - tuntasUji;

console.log("Jumlah siswa: " + nilaiUji.length);
console.log("Nilai rata-rata: " + rataUji);
console.log("Jumlah siswa tuntas: " + tuntasUji);
console.log("Jumlah siswa belum tuntas: " + belumTuntasUji);
