import { useState, useEffect } from "react";
import { getMenus, addMenu, updateMenu, deleteMenu } from "../api/pesanan";

export default function MenuCrud() {
  const [menus, setMenus] = useState([]);
  const [form, setForm] = useState({ nama: "", harga: "", kategori: "", deskripsi: "" });
  const [editId, setEditId] = useState(null);

  // ambil data menu
  const loadData = async () => {
    const data = await getMenus();
    setMenus(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  // handle tambah atau update
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await updateMenu(editId, form);
      setEditId(null);
    } else {
      await addMenu(form);
    }
    setForm({ nama: "", harga: "", kategori: "", deskripsi: "" });
    loadData();
  };

  // handle edit
  const handleEdit = (menu) => {
    setForm(menu);
    setEditId(menu.id);
  };

  // handle hapus
  const handleDelete = async (id) => {
    await deleteMenu(id);
    loadData();
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">🍛 CRUD Menu Rumah Makan Padang</h1>

      {/* Form tambah/edit */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md mb-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Nama Menu"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            className="border p-2 rounded"
            required
          />
          <input
            type="number"
            placeholder="Harga"
            value={form.harga}
            onChange={(e) => setForm({ ...form, harga: e.target.value })}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Kategori"
            value={form.kategori}
            onChange={(e) => setForm({ ...form, kategori: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Deskripsi"
            value={form.deskripsi}
            onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
            className="border p-2 rounded col-span-2"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {editId ? "Update Menu" : "Tambah Menu"}
        </button>
      </form>

      {/* Tabel data menu */}
      <table className="w-full bg-white rounded shadow-md">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Nama</th>
            <th className="p-3 text-left">Harga</th>
            <th className="p-3 text-left">Kategori</th>
            <th className="p-3 text-left">Deskripsi</th>
            <th className="p-3 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {menus.map((menu) => (
            <tr key={menu.id} className="border-t">
              <td className="p-3">{menu.id}</td>
              <td className="p-3">{menu.nama}</td>
              <td className="p-3">{menu.harga}</td>
              <td className="p-3">{menu.kategori}</td>
              <td className="p-3">{menu.deskripsi}</td>
              <td className="p-3 text-center">
                <button
                  onClick={() => handleEdit(menu)}
                  className="bg-yellow-400 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(menu.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
