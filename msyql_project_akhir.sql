CREATE DATABASE IF NOT EXISTS rm_padang;
USE rm_padang;

CREATE TABLE IF NOT EXISTS pesanan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_pelanggan VARCHAR(100),
  nama_menu VARCHAR(100),
  jumlah INT,
  total_harga INT,
  tanggal TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
