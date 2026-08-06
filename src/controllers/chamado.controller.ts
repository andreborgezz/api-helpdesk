import express, {request, response, type Request, type Response} from 'express';

const app = express();
app.use(express.json());

//post chamado
export const criarChamado = async (req: Request, res: Response) => {
    const { categoria, assunto, descricao } = req.body;
    res.status(201).json({ message: 'Chamado criado com sucesso.' });
};

// get chamados
export const listaChamados = async (req: Request, res: Response) => {
    const { id, categoria, assunto, descricao, status } = req.query;
    return res.status(200).json({ id, categoria, assunto, descricao, status });
    //pra testar se ta pegando a rota
    // return res.json({ status: `get lista de chamados}` });
};

//delete chamado
export const deletarChamado = async (req: Request, res: Response) => {
    const { id } = req.params;
    res.status(200).json({ message: `Chamado id: ${id} deletado com sucesso.` });
};

//t.i atualiza o status do chamado
export const atualizarStatusChamado = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;
    res.status(200).json({ message: `Status do chamado id: ${id} atualizado para ${status}.` });
};