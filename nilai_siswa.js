// Array Nilai Siswa

const nilaiSiswa = [80, 90, 85, 75, 95];

let totalNilai = 0;

console.log("=== DATA NILAI SISWA ===");

for (let i = 0; i < nilaiSiswa.length; i++) {
    console.log(`Nilai siswa ke-${i + 1}: ${nilaiSiswa[i]}`);

    totalNilai += nilaiSiswa[i];
}

const rataRata = totalNilai / nilaiSiswa.length;

console.log("-----------------------");
console.log("Total nilai:", totalNilai);
console.log("Rata-rata nilai:", rataRata);