const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const usuarioRoutes = require('./src/routes/usuario.router');
const consumoRoutes = require('./src/routes/consumo.router');

app.use('/usuario', usuarioRoutes);
app.use('/consumo', consumoRoutes);

app.listen(3000, () => {
    console.log('Servidor online na porta 3000');
});
