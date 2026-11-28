const express = require('express');
const path = require('node:path');
const db = require('./db');

const app = express();
app.use(express.json());

// Serve the website files from the public folder.
app.use(express.static(path.join(__dirname, 'public')));

// Give the browser a URL for Bootstrap's installed CSS.
app.use('/bootstrap', express.static(
    path.join(__dirname, 'node_modules', 'bootstrap', 'dist', 'css')
));

// Read all pet records and send them to the browser as JSON.
app.get('/api/pets', (req, res) => {
    const pets = db.prepare('SELECT id, name, species FROM pets ORDER BY id').all();
    res.json(pets);
});

// Validate the form data and save a new pet to SQLite.
app.post('/api/pets', (req, res) => {
    const { name, species } = req.body ?? {};

    if (typeof name !== 'string' || typeof species !== 'string' ||
        !name.trim() || !species.trim()) {
        return res.status(400).json({ error: 'Enter a name and species.' });
    }

    const result = db.prepare(
        'INSERT INTO pets (name, species) VALUES (?, ?)'
    ).run(name.trim(), species.trim());

    res.status(201).json({ id: result.lastInsertRowid });
});

// Update the pet identified by the ID in the URL.
app.put('/api/pets/:id', (req, res) => {
    const id = Number(req.params.id);
    const { name, species } = req.body ?? {};

    if (!Number.isSafeInteger(id) || id < 1) {
        return res.status(400).json({ error: 'Invalid pet ID.' });
    }

    if (typeof name !== 'string' || typeof species !== 'string' ||
        !name.trim() || !species.trim()) {
        return res.status(400).json({ error: 'Enter a name and species.' });
    }

    const result = db.prepare(
        'UPDATE pets SET name = ?, species = ? WHERE id = ?'
    ).run(name.trim(), species.trim(), id);

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Pet not found.' });
    }

    res.json({ id });
});

app.listen(3000, 'localhost', () => {
    console.log('Pet Shop Manager is running at http://localhost:3000');
});