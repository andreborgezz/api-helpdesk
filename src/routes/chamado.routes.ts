import { Router } from "express"; 
import { criarChamado, listaChamados, deletarChamado, atualizarStatusChamado } from "../controllers/chamado.controller.js";
import { autenticar, autorizarTIAdmin } from "../middlewares/auth.middleware.js";

const chamadoRoutes = Router();

chamadoRoutes.post("/chamado", autenticar, criarChamado);
chamadoRoutes.get("/chamados", listaChamados);
chamadoRoutes.delete("/chamado/:id", autenticar, deletarChamado);
chamadoRoutes.put("/chamado/:id/status", autenticar, autorizarTIAdmin, atualizarStatusChamado);

export default chamadoRoutes;