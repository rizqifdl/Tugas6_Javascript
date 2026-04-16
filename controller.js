let data = window.data || [];

if (!data || data.length === 0) {
  console.error(" ERROR: Data tidak ditemukan! Pastikan data.js di-load dulu");
}

const lihatData = () => {
  console.log("\n === LIHAT SEMUA DATA ===");
  console.log("NAMA".padEnd(12) + "UMUR".padEnd(6) + "ALAMAT".padEnd(12) + "EMAIL");
  console.log("-".repeat(50));
  
  data.map((item) => {
    console.log(
      item.nama.padEnd(12) + 
      item.umur.toString().padEnd(6) + 
      item.alamat.padEnd(12) + 
      item.email
    );
  });
  
  console.log("-".repeat(50));
  console.log(`Total: ${data.length} orang\n`);
};

const tambahData = () => {
  data.push({
    nama: "Hadi",
    umur: 26,
    alamat: "Padang",
    email: "hadi@email.com"
  });
  
  data.push({
    nama: "Fira", 
    umur: 29,
    alamat: "Palembang",
    email: "fira@email.com"
  });
  
  console.log(" TAMBAH 2 DATA BARU!");
  console.log("Total sekarang:", data.length, "orang\n");
};

// 🔥 3. HAPUS DATA - PAKAI FILTER
const hapusData = (nama) => {
  const sebelum = data.length;
  data = data.filter(item => item.nama !== nama);
  
  if (data.length < sebelum) {
    console.log(` HAPUS "${nama}" BERHASIL! (${sebelum} → ${data.length})`);
  } else {
    console.log(` "${nama}" TIDAK DITEMUKAN!`);
  }
  console.log("");
};

// 🔥 RUN DEMO

// EXPORT GLOBAL (untuk HTML onclick)
window.lihatData = lihatData;
window.tambahData = tambahData;
window.hapusData = hapusData;
