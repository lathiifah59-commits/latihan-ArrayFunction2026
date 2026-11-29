// Studi Kasus: Mengolah Nilai Akhir Siswa

function hitungNilaiAkhir(nilaiTugas, nilaiUjian) {
    const nilaiAkhir = (nilaiTugas * 0.4) + (nilaiUjian * 0.6);
    return nilaiAkhir;
}

function tentukanStatus(nilaiAkhir) {
    if (nilaiAkhir >= 75) {
        return "Tuntas";
    } else {
        return "Belum Tuntas";
    }
}

function buatLaporanNilai(nama, nilaiTugas, nilaiUjian) {
    const nilaiAkhir = hitungNilaiAkhir(nilaiTugas, nilaiUjian);
    const status = tentukanStatus(nilaiAkhir);

    return `Nama: ${nama}
Nilai Tugas: ${nilaiTugas}
Nilai Ujian: ${nilaiUjian}
Nilai Akhir: ${nilaiAkhir}
Status: ${status}`;
}

const laporan = buatLaporanNilai("Andi", 80, 90);

console.log(laporan);