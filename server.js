require('dotenv').config();
console.log('DB_HOST:', process.env.DB_HOST);
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 3306,
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0
});

db.getConnection((err, connection) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
    } else {
        console.log('Connected to MySQL database');
        connection.release();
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