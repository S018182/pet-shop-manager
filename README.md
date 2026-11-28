# Pet Shop Manager

A small website for practising CRUD with a database. CRUD stands for
Create, Read, Update and Delete. The website currently lets users add,
view and edit pet records. Deleting pets is planned for step 7.

## Running locally

This project uses Node.js 26 and its built-in SQLite module.
Open PowerShell in the project folder and run:

```powershell
npm.cmd ci
npm.cmd start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
Press `Ctrl+C` in the terminal to stop the server.

I use `npm.cmd` because PowerShell blocked the `npm.ps1` launcher on
my computer.

The app creates `pets.db` when it first starts. A fresh copy starts
with an empty pet list. Git ignores `pets.db` and `node_modules/`.

## How it works

| File | Purpose |
| --- | --- |
| `public/index.html` | Contains the page layout, pet form and pet list. |
| `public/style.css` | Adds custom colours alongside Bootstrap. |
| `public/script.js` | Loads the pet list and handles adding and editing pets. |
| `server.js` | Runs Express and handles requests from the browser. |
| `db.js` | Opens the SQLite database and creates the pets table if needed. |

### API routes

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/pets` | Uses `SELECT` to read pets and returns them as JSON. |
| `POST` | `/api/pets` | Checks the name and species, then uses `INSERT` to add a pet. |
| `PUT` | `/api/pets/:id` | Checks the details and uses `UPDATE` to edit the pet with that ID. |

## Development log

### Step 1: Create the first page

I created an HTML page with a heading and an empty pet list. I gave
the list an ID so JavaScript could find it later. I made the first
Git commit and pushed it to GitHub.

### Step 2: Set up Express and Bootstrap

I installed Express and Bootstrap using npm. Express serves the
website files and makes Bootstrap's CSS available to the browser.
I used Bootstrap classes for the layout and added my own colours
in `style.css`.

**Test:** I started the server and opened the styled page at
`http://localhost:3000`.

### Step 3: Create the SQLite database

I created `db.js` to open `pets.db` and set up a `pets` table.
Each pet has an ID, a name and a species. The ID identifies the
correct pet even when two pets share a name.

**Issue and fix:** My first test could not call `db.prepare()` because
I had unsaved changes in `db.js`. I saved the file before retrying.

**Test:** Insert Pip the rabbit, then use a separate Node command to
check that Pip can be read back from the database.

### Step 4: Display pets from the database

I added `GET /api/pets` to read the records from SQLite and return
them as JSON. In `script.js`, I used `fetch()` to request the data
and created a list item for each pet.

**Test:** Open `/api/pets` and check for Pip's record. Then open the
home page and check that it shows `Pip (Rabbit)`.

### Step 5: Add pets through the website

I added a form for the pet's name and species. JavaScript sends the
form details to `POST /api/pets`. The server checks both fields and
uses `INSERT` to save the pet. The browser then reloads the list.

**Tests**
- Add Milo the cat and check that he appears and stays listed after refreshing.
- Submit a name made up of spaces and check that the app shows an error
  and adds no record.

### Step 6: Edit an existing pet

I added an Edit button that fills the form with the selected pet's
details. The browser remembers the pet's ID and sends a `PUT` request
when I save. The SQL `WHERE` clause uses the ID to update one record.

**Tests**
- Rename Milo to Milo Junior and check that the new name stays after refreshing.
- Start another edit, change a field and click Cancel. Check that the saved
  details stay the same.
- Add a new pet to check that the form still works in Add mode.

**Issue and fix:** The API returned all three pets, but the page
showed an empty list. I updated the form so its element IDs matched
`script.js`. The pet list and Edit buttons then appeared.