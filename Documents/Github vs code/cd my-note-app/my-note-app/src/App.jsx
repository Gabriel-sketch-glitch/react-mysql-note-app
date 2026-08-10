import { useState, useEffect } from 'react';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [inputNote, setInputNote] = useState('');
  const [editId, setEditId] = useState(null);
  const [showNotes, setShowNotes] = useState(true);

  // Fetch all notes from MySQL when component loads
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/notes');
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
    }
  };

  // Handle Create (C) and Update (U)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputNote.trim()) return;

    if (editId !== null) {
      // UPDATE in MySQL
      await fetch(`http://localhost:5000/api/notes/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputNote }),
      });
      setEditId(null);
    } else {
      // CREATE in MySQL
      await fetch('http://localhost:5000/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputNote }),
      });
    }

    setInputNote('');
    fetchNotes();
  };

  // Handle Delete (D)
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/notes/${id}`, {
      method: 'DELETE',
    });
    fetchNotes();
  };

  // Handle Edit Trigger
  const handleEdit = (note) => {
    setInputNote(note.text);
    setEditId(note.id);
  };

  return (
    <div style={{ padding: '30px', maxWidth: '400px', margin: '50px auto', border: '2px solid #333', borderRadius: '10px', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center' }}>Note App (MySQL)</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '15px' }}>
        <input
          type="text"
          value={inputNote}
          onChange={(e) => setInputNote(e.target.value)}
          placeholder="Today is CRUD operation..."
          style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box', fontSize: '16px' }}
        />

        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" style={{ flex: 1, padding: '10px', cursor: 'pointer' }}>
            {editId !== null ? 'Update Note' : 'Submit'}
          </button>
          <button
            type="button"
            onClick={() => setShowNotes(!showNotes)}
            style={{ flex: 1, padding: '10px', cursor: 'pointer' }}
          >
            {showNotes ? 'Hide Display' : 'Display'}
          </button>
        </div>
      </form>

      {showNotes && (
        <div style={{ marginTop: '20px' }}>
          {notes.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#888' }}>No notes in database.</p>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                style={{
                  border: '1px solid #ccc',
                  padding: '10px',
                  marginBottom: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderRadius: '5px'
                }}
              >
                <span>{note.text}</span>
                <div>
                  <button
                    onClick={() => handleEdit(note)}
                    style={{ marginRight: '5px', padding: '5px 10px', cursor: 'pointer' }}
                  >
                    U
                  </button>
                  <button
                    onClick={() => handleDelete(note.id)}
                    style={{ padding: '5px 10px', color: 'red', cursor: 'pointer' }}
                  >
                    D
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}