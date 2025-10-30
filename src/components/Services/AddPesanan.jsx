import { useState } from "react";
import { addMenu } from "../../api/pesanan";

export default function AddMenu({ onAdded }) {
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [kategori, setKategori] = useState("");
  const [deskripsi, setDeskripsi] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addMenu({ nama, harga, kategori, deskripsi });
    onAdded();
    setNama("");
    setHarga("");
    setKategori("");
    setDeskripsi("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white shadow rounded mb-6">
      <h2 className="text-xl font-bold mb-4">Tambah Menu Baru</h2>
      <div className="mb-2">
        <input
          type="text"
          placeholder="Nama Menu"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </div>
      <div className="mb-2">
        <input
          type="number"
          placeholder="Harga"
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </div>
      <div className="mb-2">
        <input
          type="text"
          placeholder="Kategori"
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </div>
      <div className="mb-2">
        <textarea
          placeholder="Deskripsi"
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
          className="border p-2 w-full rounded"
        ></textarea>
      </div>
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Simpan
      </button>
    </form>
  );
}
