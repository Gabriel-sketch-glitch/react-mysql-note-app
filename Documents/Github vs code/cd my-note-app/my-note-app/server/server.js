const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Database Connection Configuration
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // Your MySQL username
  password: 'Gabriel@411724106021',      // Your MySQL password (leave empty if none)
  database: 'notes_db'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('Connected to MySQL Database');
  }
});

// READ (Get all notes)
app.get('/api/notes', (req, res) => {
  db.query('SELECT * FROM notes', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// CREATE (Add note)
app.post('/api/notes', (req, res) => {
  const { text } = req.body;
  db.query('INSERT INTO notes (text) VALUES (?)', [text], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, text });
  });
});

// UPDATE (Edit note)
app.put('/api/notes/:id', (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  db.query('UPDATE notes SET text = ? WHERE id = ?', [text, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Note updated successfully' });
  });
});

// DELETE (Remove note)
app.delete('/api/notes/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM notes WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Note deleted successfully' });
  });
});

app.listen(5000, () => {
  console.log('Backend server running on http://localhost:5000');
});