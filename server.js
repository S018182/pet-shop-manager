const express = require('express');
const path = require('node:path');

const app = express();

// Serve the website files from the public folder.
app.use(express.static(path.join(__dirname, 'public')));

// Give the browser a URL for Bootstrap's installed CSS.
app.use('/bootstrap', express.static(
    path.join(__dirname, 'node_modules', 'bootstrap', 'dist', 'css')
));

app.listen(3000, 'localhost', () => {
    console.log('Pet Shop Manager is running at http://localhost:3000');
});