import { useEffect, useState } from "react";
import { getPesanan, deletePesanan, updatePesanan } from "../api/pesanan";
import AddPesanan from "../Services/AddPesanan";

export default function DaftarPesanan() {
  const [pesanan, setPesanan] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const fetchPesanan = async () => {
    const res = await getPesanan();
    setPesanan(res.data);
  };

  const handleDelete = async (id) => {
    await deletePesanan(id);
    fetchPesanan();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditData(item);
  };

  const handleUpdate = async () => {
    await updatePesanan(editingId, editData);
    setEditingId(null);
    fetchPesanan();
  };

  useEffect(() => {
    fetchPesanan();
  }, []);

  return (
    <div className="pesanan-container">
      <h2>Daftar Pesanan</h2>
      <AddPesanan onAdded={fetchPesanan} />

      <table>
        <thead>
          <tr>
            <th>Nama Pelanggan</th>
            <th>Nama Menu</th>
            <th>Jumlah</th>
            <th>Total Harga</th>
            <th>Tanggal</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {pesanan.map((p) => (
            <tr key={p.id}>
              <td>
                {editingId === p.id ? (
                  <input
                    value={editData.nama_pelanggan}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        nama_pelanggan: e.target.value,
                      })
                    }
                  />
                ) : (
                  p.nama_pelanggan
                )}
              </td>
              <td>
                {editingId === p.id ? (
                  <input
                    value={editData.nama_menu}
                    onChange={(e) =>
                      setEditData({ ...editData, nama_menu: e.target.value })
                    }
                  />
                ) : (
                  p.nama_menu
                )}
              </td>
              <td>
                {editingId === p.id ? (
                  <input
                    type="number"
                    value={editData.jumlah}
                    onChange={(e) =>
                      setEditData({ ...editData, jumlah: e.target.value })
                    }
                  />
                ) : (
                  p.jumlah
                )}
              </td>
              <td>
                {editingId === p.id ? (
                  <input
                    type="number"
                    value={editData.total_harga}
                    onChange={(e) =>
                      setEditData({ ...editData, total_harga: e.target.value })
                    }
                  />
                ) : (
                  p.total_harga
                )}
              </td>
              <td>{new Date(p.tanggal).toLocaleString()}</td>
              <td>
                {editingId === p.id ? (
                  <button onClick={handleUpdate}>Simpan</button>
                ) : (
                  <button onClick={() => handleEdit(p)}>Edit</button>
                )}
                <button onClick={() => handleDelete(p.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
