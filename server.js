const express = require('express');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Route to serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API: Hash Password
app.post('/hash', async (req, res) => {
    try {
        const { password } = req.body;
        if (!password) {
            return res.status(400).json({ error: 'Password is required' });
        }

        // Generate a salt and hash on separate function calls or auto-gen salt in hash
        // bcrypt.hash(password, saltRounds)
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        res.json({
            password: password,
            hash: hashedPassword,
            info: `Bcrypt generated a salt (cost factor: ${saltRounds}) and included it in the hash.`
        });
    } catch (error) {
        res.status(500).json({ error: 'Error hashing password' });
    }
});

// API: Verify Password
app.post('/verify', async (req, res) => {
    try {
        const { password, hash } = req.body;
        if (!password || !hash) {
            return res.status(400).json({ error: 'Password and Hash are required' });
        }

        // Compare plain password with hash
        const match = await bcrypt.compare(password, hash);

        if (match) {
            res.json({ result: 'OK', message: 'Password matches the hash!' });
        } else {
            res.json({ result: 'Fail', message: 'Password does NOT match the hash.' });
        }
    } catch (error) {
        res.json({ result: 'Fail', message: `Error verifying: ${error.message}` });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
