
const barangLab = [
    "Keyboard",
    "Mouse",
    "Monitor",
    "Kabel HDMI"
];

// Function menampilkan barang
function tampilkanBarang(daftarBarang) {
    console.log("Daftar Barang:");

    if (daftarBarang.length === 0) {
        console.log("Daftar barang kosong");
    } else {
        for (let i = 0; i < daftarBarang.length; i++) {
            console.log((i + 1) + ". " + daftarBarang[i]);
        }
    }

    console.log("Jumlah Barang: " + daftarBarang.length);
}

// Function menambahkan barang
function tambahBarang(daftarBarang, namaBarang) {
    if (namaBarang === "") {
        return false;
    }

    if (daftarBarang.includes(namaBarang)) {
        return false;
    }

    daftarBarang.push(namaBarang);
    return true;
}

// Function mencari barang
function cariBarang(daftarBarang, namaBarang) {
    return daftarBarang.indexOf(namaBarang);
}

// Function menghapus barang
function hapusBarang(daftarBarang, namaBarang) {
    const indeks = cariBarang(daftarBarang, namaBarang);

    if (indeks === -1) {
        return false;
    }

    daftarBarang.splice(indeks, 1);
    return true;
}

// Integrasi seluruh function
console.log("=== INVENTARIS LABORATORIUM ===");

console.log("\nDaftar Barang Awal:");
tampilkanBarang(barangLab);

console.log("\n[Tambah Barang]");
if (tambahBarang(barangLab, "Webcam")) {
    console.log("Webcam berhasil ditambahkan.");
} else {
    console.log("Penambahan ditolak.");
}

console.log("\n[Cari Barang]");
const indeksMonitor = cariBarang(barangLab, "Monitor");

if (indeksMonitor !== -1) {
    console.log("Monitor ditemukan pada indeks " + indeksMonitor + ".");
} else {
    console.log("Monitor tidak ditemukan.");
}

console.log("\n[Hapus Barang]");
if (hapusBarang(barangLab, "Mouse")) {
    console.log("Mouse berhasil dihapus.");
} else {
    console.log("Penghapusan gagal.");
}

console.log("\nDaftar Barang Terbaru:");
tampilkanBarang(barangLab);

// Pengujian
console.log("\n=== PENGUJIAN ===");

const dataUji = ["Keyboard", "Mouse", "Monitor", "Kabel HDMI"];

console.log("Tambah Printer:",
    tambahBarang(dataUji, "Printer"));

console.log("Tambah Monitor:",
    tambahBarang(dataUji, "Monitor"));

console.log("Tambah nama kosong:",
    tambahBarang(dataUji, ""));

console.log("Cari Scanner:",
    cariBarang(dataUji, "Scanner"));

console.log("Hapus Scanner:",
    hapusBarang(dataUji, "Scanner"));

console.log("\nArray kosong:");
tampilkanBarang([]);
