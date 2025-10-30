import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const PesananList = () => {
  const [pesanan, setPesanan] = useState([]);
  const [form, setForm] = useState({
    nama_pelanggan: "",
    nama_menu: "",
    jumlah: "",
    total_harga: "",
  });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  // 🔄 Ambil data dari backend
  const fetchPesanan = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/pesanan");
      setPesanan(res.data);
    } catch (err) {
      toast.error("Gagal memuat data!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 💾 Tambah atau update pesanan
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validasi form
    if (form.jumlah <= 0) {
      toast.error("Jumlah harus lebih dari 0!");
      return;
    }
    if (!form.nama_pelanggan || !form.nama_menu || !form.total_harga) {
      toast.error("Harap isi semua field!");
      return;
    }

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/pesanan/${editId}`, form);
        toast.success("Pesanan berhasil diupdate!");
      } else {
        await axios.post("http://localhost:5000/api/pesanan", form);
        toast.success("Pesanan berhasil disimpan!");
      }
      setForm({
        nama_pelanggan: "",
        nama_menu: "",
        jumlah: "",
        total_harga: "",
      });
      setEditId(null);
      fetchPesanan();
    } catch (err) {
      toast.error("Gagal menyimpan pesanan!");
      console.error(err);
    }
  };

  // ❌ Hapus pesanan
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus pesanan ini?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/pesanan/${id}`);
      toast.success("Pesanan berhasil dihapus!");
      fetchPesanan();
    } catch (err) {
      toast.error("Gagal menghapus pesanan!");
      console.error(err);
    }
  };

  // ✏️ Isi form untuk edit
  const handleEdit = (item) => {
    setForm({
      nama_pelanggan: item.nama_pelanggan,
      nama_menu: item.nama_menu,
      jumlah: item.jumlah,
      total_harga: item.total_harga,
    });
    setEditId(item.id);
    toast("Mode edit aktif ✏️");
  };

  useEffect(() => {
    fetchPesanan();
  }, []);

  // 🔍 Filter dan pagination
  const filteredData = pesanan.filter(
    (p) =>
      p.nama_pelanggan.toLowerCase().includes(search.toLowerCase()) ||
      p.nama_menu.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="bg-white dark:bg-gray-900 shadow-md rounded-2xl p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">📋 Daftar Pesanan</h2>

      {/* 🔍 Search bar */}
      <div className="mb-4 flex justify-between items-center">
        <input
          type="text"
          placeholder="Cari nama pelanggan/menu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg p-2 w-full md:w-1/2 dark:bg-gray-800"
        />
      </div>

      {/* 📝 Form tambah/edit */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6"
      >
        <input
          type="text"
          placeholder="Nama Pelanggan"
          value={form.nama_pelanggan}
          onChange={(e) => setForm({ ...form, nama_pelanggan: e.target.value })}
          className="border rounded-lg p-2 dark:bg-gray-800"
          required
        />
        <input
          type="text"
          placeholder="Nama Menu"
          value={form.nama_menu}
          onChange={(e) => setForm({ ...form, nama_menu: e.target.value })}
          className="border rounded-lg p-2 dark:bg-gray-800"
          required
        />
        <input
          type="number"
          placeholder="Jumlah"
          value={form.jumlah}
          onChange={(e) => setForm({ ...form, jumlah: e.target.value })}
          className="border rounded-lg p-2 dark:bg-gray-800"
          min="1"
          required
        />
        <input
          type="number"
          placeholder="Total Harga"
          value={form.total_harga}
          onChange={(e) => setForm({ ...form, total_harga: e.target.value })}
          className="border rounded-lg p-2 dark:bg-gray-800"
          required
        />

        <button
          type="submit"
          className="col-span-full bg-red-600 hover:bg-red-900 text-white font-semibold py-2 rounded-lg transition"
        >
          {editId ? "💾 Simpan Perubahan" : "➕ Tambah Pesanan"}
        </button>
      </form>

      {/* 🌀 Loading state */}
      {loading ? (
        <p className="text-center py-6 text-gray-500 animate-pulse">
          🔄 Memuat data pesanan...
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 dark:border-gray-700 text-sm">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="border p-2">Nama Pelanggan</th>
                <th className="border p-2">Nama Menu</th>
                <th className="border p-2">Jumlah</th>
                <th className="border p-2">Total Harga</th>
                <th className="border p-2">Tanggal</th>
                <th className="border p-2">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <td className="border p-2">{item.nama_pelanggan}</td>
                    <td className="border p-2">{item.nama_menu}</td>
                    <td className="border p-2">{item.jumlah}</td>
                    <td className="border p-2">Rp {item.total_harga}</td>
                    <td className="border p-2">
                      {new Date(item.tanggal).toLocaleString()}
                    </td>
                    <td className="border p-2 flex gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(item)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-3 text-gray-500 dark:text-gray-400"
                  >
                    Belum ada pesanan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex justify-center items-center gap-2 mt-4">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-3 py-1 bg-gray-300 dark:bg-gray-700 rounded-md disabled:opacity-50"
        >
          ⬅️ Prev
        </button>
        <span className="text-sm">
          Halaman {page} dari {totalPages || 1}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="px-3 py-1 bg-gray-300 dark:bg-gray-700 rounded-md disabled:opacity-50"
        >
          Next ➡️
        </button>
      </div>
    </div>
  );
};

export default PesananList;
