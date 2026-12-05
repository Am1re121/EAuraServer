const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '918313164',
  database: 'eaura'
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
    } else {
        console.log('Connected to MySQL database');
    }
});

app.get('/api/students', (req, res) => {
    const query = 'SELECT * FROM students ORDER BY id ASC';
    db.query(query, (err, results) => {
        if(err) {
            console.error('Error fetching students:', err);
            return res.status(500).send('Error fetching students');
        }

        res.json(results);
    });
});

app.get('/', (req, res) => {
    res.send('Welcome to the EAura API');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});