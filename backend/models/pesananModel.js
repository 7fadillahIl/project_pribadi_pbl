import db from "../db.js";

// Ambil semua pesanan
export const getAllPesanan = async () => {
  const [rows] = await db.query("SELECT * FROM pesanan");
  return rows;
};

// Ambil pesanan berdasarkan ID
export const getPesananById = async (id) => {
  const [rows] = await db.query("SELECT * FROM pesanan WHERE id = ?", [id]);
  return rows[0];
};

// Tambah pesanan
export const createPesanan = async (data) => {
  const { nama_pelanggan, nama_menu, jumlah, total_harga } = data;
  const [result] = await db.query(
    "INSERT INTO pesanan (nama_pelanggan, nama_menu, jumlah, total_harga) VALUES (?, ?, ?, ?)",
    [nama_pelanggan, nama_menu, jumlah, total_harga]
  );
  return { id: result.insertId, ...data };
};

// Update pesanan
export const updatePesanan = async (id, data) => {
  const { nama_pelanggan, nama_menu, jumlah, total_harga } = data;
  await db.query(
    "UPDATE pesanan SET nama_pelanggan=?, nama_menu=?, jumlah=?, total_harga=? WHERE id=?",
    [nama_pelanggan, nama_menu, jumlah, total_harga, id]
  );
  return { id, ...data };
};

// Hapus pesanan
export const deletePesanan = async (id) => {
  await db.query("DELETE FROM pesanan WHERE id=?", [id]);
  return { message: "Pesanan berhasil dihapus" };
};
