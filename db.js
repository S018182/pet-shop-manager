const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');

// Open the database file, or create it if it does not exist yet.
const db = new DatabaseSync(path.join(__dirname, 'pets.db'));

// Set up the table on first run and keep existing records on later runs.
db.exec(`
    CREATE TABLE IF NOT EXISTS pets (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        species TEXT NOT NULL
    )
`);

module.exports = db;