const express = require('express');
const path = require('node:path');
const db = require('./db');

const app = express();

// Read JSON sent by the Add and Edit forms.
app.use(express.json());

// Serve the website files and Bootstrap CSS.
app.use(express.static(path.join(__dirname, 'public')));
app.use('/bootstrap', express.static(
    path.join(__dirname, 'node_modules', 'bootstrap', 'dist', 'css')
));

// Read all pets and send them to the browser as JSON.
app.get('/api/pets', (req, res) => {
    const pets = db.prepare(
        'SELECT id, name, species FROM pets ORDER BY id'
    ).all();

    res.json(pets);
});

// Create a pet after checking that both fields contain text.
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

// Update the pet whose ID is in the URL.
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

// Delete only the pet whose ID matches the URL.
app.delete('/api/pets/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id < 1) {
        return res.status(400).json({ error: 'Invalid pet ID.' });
    }

    const result = db.prepare(
        'DELETE FROM pets WHERE id = ?'
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Pet not found.' });
    }

    // A 204 response means the deletion succeeded and has no body.
    res.status(204).end();
});

app.listen(3000, 'localhost', () => {
    console.log('Pet Shop Manager is running at http://localhost:3000');
});