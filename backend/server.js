import express from "express";
import cors from "cors";
import pesananRoutes from "./routes/pesananRoutes.js";
import "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// ROUTE UTAMA UNTUK CEK SERVER
app.get("/", (req, res) => {
  res.send("🚀 API berjalan dengan baik! Gunakan endpoint /api/pesanan");
});

// ROUTE PESANAN
app.use("/api/pesanan", pesananRoutes);

// JALANKAN SERVER
app.listen(5000, () =>
  console.log("🚀 Server running on http://localhost:5000")
);
