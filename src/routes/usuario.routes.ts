import { Router } from 'express';
import { criarUsuario, atualizarUsuario, deletarUsuario, listarUsuarios } from '../controllers/user.controller.js';
import { loginUsuario } from '../controllers/auth.controller.js';
import { autenticar, autorizarTIAdmin } from '../middlewares/auth.middleware.js';

const usuarioRoutes = Router();

usuarioRoutes.post('/usuarios', autenticar, autorizarTIAdmin, listarUsuarios);
usuarioRoutes.post('/usuario', autenticar, autorizarTIAdmin, criarUsuario);
usuarioRoutes.put('/usuario/:id', autenticar, autorizarTIAdmin, atualizarUsuario);
usuarioRoutes.delete('/usuario/:id', autenticar, autorizarTIAdmin, deletarUsuario);
usuarioRoutes.post('/login', loginUsuario);

export default usuarioRoutes;