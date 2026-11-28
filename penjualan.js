// Array Data Penjualan

const dataPenjualan = [15000, 20000, 25000, 10000, 30000];

let totalPenjualan = 0;

console.log("=== DATA PENJUALAN ===");

for (let i = 0; i < dataPenjualan.length; i++) {
    console.log(`Penjualan produk ke-${i + 1}: Rp${dataPenjualan[i]}`);

    totalPenjualan += dataPenjualan[i];
}

console.log("----------------------");
console.log("Total penjualan: Rp" + totalPenjualan);