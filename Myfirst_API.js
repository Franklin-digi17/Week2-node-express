const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => res.send("My Week 2 API"));

app.post('/user', (req, res) => {
    const ( name, email ) = req.body;
    if (!name || !email) return res.status(400).json({error: 'Missing data' });
    res.status(201).json({ message: 'Hello', name});
});