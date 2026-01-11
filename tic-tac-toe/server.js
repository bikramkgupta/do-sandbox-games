/**
 * Tic-Tac-Toe Game - Express Application for DO App Sandbox Demo
 */
const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tic-Tac-Toe running on http://0.0.0.0:${PORT}`);
});
