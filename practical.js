const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => res.send('My Week 2 API!'));

app.use((req, res, next) => {
    console.log('${req.method} ${req.url} - ${new Date()}');
});
app.post('/register', (req, res) => {
    const {name, email} = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Missing fields' });   
})
app.get('/user/:id', (req, res) => {
    res.json({ id: req.params.id, name: 'Sample User' });
});

app.listen(3000, () => console.log('API live on port 3000'));
