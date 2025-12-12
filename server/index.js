const express = require('express');
const cors = require('cors');
const { initDatabase, getDatabase, saveDatabase } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Get all saved locations
app.get('/api/locations', (req, res) => {
  try {
    const db = getDatabase();
    const results = db.exec('SELECT * FROM locations ORDER BY created_at DESC');

    if (results.length === 0) {
      return res.json([]);
    }

    const columns = results[0].columns;
    const locations = results[0].values.map(row => {
      const location = {};
      columns.forEach((col, i) => {
        location[col] = row[i];
      });
      return location;
    });

    res.json(locations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Save a new location
app.post('/api/locations', (req, res) => {
  const { address, latitude, longitude } = req.body;

  if (!address || latitude === undefined || longitude === undefined) {
    return res.status(400).json({ error: 'Address, latitude, and longitude are required' });
  }

  try {
    const db = getDatabase();
    const createdAt = new Date().toISOString();

    db.run(
      'INSERT INTO locations (address, latitude, longitude, created_at) VALUES (?, ?, ?, ?)',
      [address, latitude, longitude, createdAt]
    );

    // Get the last inserted row ID
    const idResult = db.exec('SELECT last_insert_rowid()');
    const id = idResult[0].values[0][0];

    saveDatabase();

    res.status(201).json({
      id,
      address,
      latitude,
      longitude,
      created_at: createdAt
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a location
app.delete('/api/locations/:id', (req, res) => {
  const { id } = req.params;

  try {
    const db = getDatabase();

    // Check if location exists
    const result = db.exec('SELECT * FROM locations WHERE id = ?', [parseInt(id)]);

    if (result.length === 0 || result[0].values.length === 0) {
      return res.status(404).json({ error: 'Location not found' });
    }

    db.run('DELETE FROM locations WHERE id = ?', [parseInt(id)]);
    saveDatabase();

    res.json({ message: 'Location deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Initialize database then start server
initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});
