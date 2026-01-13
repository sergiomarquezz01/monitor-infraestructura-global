const express = require('express');
const { MongoClient } = require('mongodb');
const path = require('path');

const app = express();
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

app.use(express.static('public'));

app.get('/api/status', async (req, res) => {
    await client.connect();
    const db = client.db('infraestructura_db');
    const datos = await db.collection('monitoreo').find().sort({fecha: -1}).limit(10).toArray();
    res.json(datos);
});

app.listen(3000, () => console.log('💻 Dashboard en http://localhost:3000'));