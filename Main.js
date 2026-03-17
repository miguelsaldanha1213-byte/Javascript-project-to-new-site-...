const express = require('express');
const multer = require('multer');
const { spawn } = require('child_process');
const path = require('path');
const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.post('/register', upload.single('id_image'), (req, res) => {
    const imagePath = req.file.path;
    const pythonProcess = spawn('python', ['verify.py', imagePath]);

    pythonProcess.stdout.on('data', (data) => {
        const result = data.toString().trim();
        
        if (result === "TRUE") {
            res.send(`
                <h1>Access Granted</h1>
                <p>Identity verified by AI. Profile linked successfully.</p>
            `);
        } else {
            res.status(403).send(`
                <h1>Verification Failed</h1>
                <p>AI could not detect a valid identity. Please try again.</p>
            `);
        }
    });
});

app.listen(3000, () => {
    console.log('Security Server running on http://localhost:3000');
});

