const express = require('express');
const app = express();

app.use(express.json());
app.use('/api', require('./routes/miembros.routes'));

app.get('/', (req, res) => res.send('API Familia CRUD - Funcionando'));

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));