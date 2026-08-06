import { Router } from "express"; 
import { criarChamado, listaChamados, deletarChamado, atualizarStatusChamado } from "../controllers/chamado.controller.js";

const chamadoRoutes = Router();

chamadoRoutes.post("/chamado", criarChamado);
chamadoRoutes.get("/chamados", listaChamados);
chamadoRoutes.delete("/chamado/:id", deletarChamado);
chamadoRoutes.put("/chamado/:id/status", atualizarStatusChamado);

export default chamadoRoutes;