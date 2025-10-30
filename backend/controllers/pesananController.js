import {
  getAllPesanan,
  getPesananById,
  createPesanan,
  updatePesanan,
  deletePesanan,
} from "../models/pesananModel.js";

// Tampilkan semua pesanan
export const showPesanan = async (req, res) => {
  try {
    const results = await getAllPesanan();
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Tampilkan pesanan berdasarkan ID
export const showPesananById = async (req, res) => {
  try {
    const result = await getPesananById(req.params.id);
    if (!result)
      return res.status(404).json({ message: "Pesanan tidak ditemukan" });
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Tambah pesanan baru
export const createPesananController = async (req, res) => {
  try {
    const result = await createPesanan(req.body);
    res.json({ message: "Pesanan berhasil ditambahkan!", data: result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update pesanan
export const updatePesananController = async (req, res) => {
  try {
    const result = await updatePesanan(req.params.id, req.body);
    res.json({ message: "Pesanan berhasil diupdate!", data: result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Hapus pesanan
export const deletePesananController = async (req, res) => {
  try {
    const result = await deletePesanan(req.params.id);
    res.json({ message: "Pesanan berhasil dihapus!", data: result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
