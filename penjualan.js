// Array Data Inventaris Barang

const dataInventaris = [
    { nama: "Buku", stok: 20 },
    { nama: "Pulpen", stok: 30 },
    { nama: "Pensil", stok: 25 },
    { nama: "Penghapus", stok: 15 },
    { nama: "Penggaris", stok: 10 }
];

// Fungsi menghitung total stok
function hitungTotalStok(data) {
    let total = 0;

    for (let i = 0; i < data.length; i++) {
        total += data[i].stok;
    }

    return total;
}

// Fungsi menentukan status stok
function tentukanStatus(stok) {
    if (stok <= 10) {
        return "Stok Menipis";
    } else {
        return "Stok Aman";
    }
}

// Fungsi membuat laporan inventaris
function buatLaporanInventaris(data) {
    console.log("=== DATA INVENTARIS ===");

    for (let i = 0; i < data.length; i++) {
        const status = tentukanStatus(data[i].stok);

        console.log(
            `Barang: ${data[i].nama}, Stok: ${data[i].stok}, Status: ${status}`
        );
    }

    const total = hitungTotalStok(data);

    console.log("----------------------");
    console.log("Total seluruh stok:", total);
}

// Memanggil fungsi
buatLaporanInventaris(dataInventaris);