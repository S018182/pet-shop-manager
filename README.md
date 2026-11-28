# Pet Shop Manager

Pet Shop Manager is a small website for practising CRUD with a database.
CRUD stands for Create, Read, Update and Delete. The website lets users
add, view, edit and delete pet records. Each record has an ID, a name
and a species.

## Running locally

You need Node.js 26, which includes the SQLite module used by this project.

Open PowerShell in the project folder and run:

```powershell
npm.cmd ci
npm.cmd start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
Press `Ctrl+C` in the terminal to stop the server.

`npm.cmd ci` installs Express and Bootstrap using the versions in
`package-lock.json`. I use `npm.cmd` because PowerShell blocked the
`npm.ps1` launcher on my computer.

The server creates `pets.db` on first run. A fresh copy starts with
an empty pet list. Git ignores the local database and `node_modules/`.

## How it works

The browser uses `fetch()` to send requests to Express. Express runs
SQL against the SQLite database and sends a response back to the browser.
After adding, editing or deleting a pet, the browser fetches the list
again so it shows the latest records.

| File | Purpose |
| --- | --- |
| `public/index.html` | Contains the page layout, pet form and pet list. |
| `public/style.css` | Adds custom colours alongside Bootstrap. |
| `public/script.js` | Loads the pet list and handles adding, editing and deleting pets. |
| `server.js` | Serves the website and handles the four CRUD routes. |
| `db.js` | Opens `pets.db` and creates the `pets` table if needed. |

## API routes

| CRUD action | Method | Route | What it does |
| --- | --- | --- | --- |
| Create | `POST` | `/api/pets` | Validates the name and species, then adds a record with `INSERT`. |
| Read | `GET` | `/api/pets` | Reads the records with `SELECT` and returns them as JSON. |
| Update | `PUT` | `/api/pets/:id` | Validates the details and uses `UPDATE` to change one record by ID. |
| Delete | `DELETE` | `/api/pets/:id` | Uses `DELETE` to remove one record by ID. |

The update and delete routes use `WHERE id = ?` to target a single pet.
The `?` placeholders let the server pass values into SQL separately
from the query itself.

## Development log

### Step 1: Create the first page

I created a basic HTML page with a heading and an empty pet list.
I gave the list an ID so JavaScript could find it later. I made the
first Git commit and pushed it to GitHub.

### Step 2: Set up Express and Bootstrap

I installed Express and Bootstrap using npm. Express serves the files
in `public` and makes Bootstrap's CSS available to the browser.
I used Bootstrap classes for the layout and added my own colours in
`style.css`. I started the server and checked that the styled page loaded.

### Step 3: Create the SQLite database

I created `db.js` to open `pets.db` and set up the `pets` table.
The ID identifies the correct record even when two pets share a name.

My first database test failed at `db.prepare()` because I had unsaved
changes in `db.js`. I saved the file before retrying.

### Step 4: Display pets from the database

I added `GET /api/pets` to read the records from SQLite and return them
as JSON. I used `fetch()` in `script.js` to request the records and
created a list item for each pet.

### Step 5: Add pets through the website

I added a form for the pet's name and species. JavaScript sends the
details to `POST /api/pets`. The server checks both fields before
saving the record, and the browser refreshes the list after a save.

### Step 6: Edit an existing pet

I reused the Add Pet form for editing. Clicking Edit fills the form
with the selected pet's details. When I save, the browser sends a
`PUT` request with that pet's ID. Cancel returns the form to Add mode.

The API returned Pip, Jimbo and Milo, but the home page showed an
empty list. I updated the form element IDs to match `script.js`.
The pet list and Edit buttons then appeared.

### Step 7: Delete pets

I added a Delete button to each pet in the list. After confirmation,
the browser sends a `DELETE` request with the selected pet's ID.
The server removes the record from SQLite and the browser reloads
the list. If the form was editing that pet, it returns to Add mode.

## Final testing

Use a new test pet called Nibbles so the existing records can stay in
the database. Record what happened in the last column after each check.

| Test | Expected result | Actual result |
| --- | --- | --- |
| Add Nibbles as a Hamster. | Nibbles appears immediately in the list. | |
| Refresh the page. | Nibbles is still listed. | |
| Edit the name to Nibbles Junior, save and refresh. | The updated name is still shown. | |
| Click Delete on Nibbles Junior and cancel. | Nibbles Junior stays in the list. | |
| Click Delete again, confirm and refresh. | Nibbles Junior is gone. The other pets are still listed. | |
| Submit a name made up of spaces with a valid species. | An error appears and no pet is added. | |