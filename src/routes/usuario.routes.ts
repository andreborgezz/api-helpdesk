import { Router } from 'express';
import { criarUsuario, atualizarUsuario, deletarUsuario } from '../controllers/user.controller.js';
import { loginUsuario } from '../controllers/auth.controller.js';
import { autenticar, autorizarTIAdmin } from '../middlewares/auth.middleware.js';

const usuarioRoutes = Router();

usuarioRoutes.post('/usuario', autenticar, autorizarTIAdmin, criarUsuario);
usuarioRoutes.put('/usuario/:id', atualizarUsuario);
usuarioRoutes.delete('/usuario/:id', deletarUsuario);
usuarioRoutes.post('/login', loginUsuario);

export default usuarioRoutes;