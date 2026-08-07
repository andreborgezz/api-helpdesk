import express from 'express';
import db from './database.js';
import usuarioRoutes from './src/routes/usuario.routes.js';
import chamadoRoutes from './src/routes/chamado.routes.js';

const app = express();
app.use(express.json());
const port = 3000;


app.use('/api', usuarioRoutes);
app.use('/api', chamadoRoutes);

app.get('/api', (req, res) => {
    res.json({ status: `Aplicação rodando na porta ${port}` });
});

app.listen(port, () => {
  console.log(`servidor rodando na porta: ${port}`);
});

db.connect();