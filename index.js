const express = require('express');
const mysql = require('mysql2');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('API Perpustakaan aktif 📚');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'feb1234', 
  database: 'perpustakaan',
  port: 3306
});

db.connect(err => {
  if (err) {
    console.error('Gagal koneksi ke database: ' + err.stack);
    return;
  }
  console.log('Berhasil koneksi ke database');
});

// ------------------- CRUD --------------------

// GET semua buku
app.get('/api/buku', (req, res) => {
  db.query('SELECT * FROM buku', (err, results) => {
    if (err) {
      console.error('Gagal mengambil data: ' + err.stack);
      res.status(500).send('Gagal mengambil data');
      return;
    }
    res.json(results);
  });
});

// POST tambah buku
app.post('/api/buku', (req, res) => {
  const { judul, penulis, tahun_terbit } = req.body;
  if (!judul || !penulis || !tahun_terbit) {
    return res.status(400).json({ message: 'Judul, penulis, dan tahun_terbit harus diisi' });
  }

  db.query(
    'INSERT INTO buku (judul, penulis, tahun_terbit) VALUES (?, ?, ?)',
    [judul, penulis, tahun_terbit],
    (err, results) => {
      if (err) {
        console.error('Gagal menambahkan data: ' + err.stack);
        return res.status(500).json({ message: 'Gagal menambahkan data' });
      }
      res.status(201).json({ message: 'Buku berhasil ditambahkan' });
    }
  );
});
