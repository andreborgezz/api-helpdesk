import { Router } from 'express';
import { criarUsuario, atualizarUsuario, deletarUsuario } from '../controllers/user.controller';

const usuarioRoutes = Router();

usuarioRoutes.post('/usuario', criarUsuario);
usuarioRoutes.put('/usuario/:id', atualizarUsuario);
usuarioRoutes.delete('/usuario/:id', deletarUsuario);

export default usuarioRoutes;