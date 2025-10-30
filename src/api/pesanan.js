const API_URL = "http://localhost:5000/api/pesanan";

export const getPesanan = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const createPesanan = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updatePesanan = async (id, data) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deletePesanan = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};
