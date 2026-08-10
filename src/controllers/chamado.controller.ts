import express, {request, response, type Request, type Response} from 'express';
import db from '../../database.js';
import { Query } from 'pg';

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
    try{
        const query = 'SELECT * FROM chamados';
        const values = [];
        await db.query(query, values);
        res.status(200).json({ message: 'Chamados listados com sucesso.' });
    }catch(error){
        res.status(500).json({ message: 'Erro ao listar chamados.' });
        console.error(error);
    }
};

//delete chamado
export const deletarChamado = async (req: Request, res: Response) => {
    const { id } = req.params;
    res.status(200).json({ message: `Chamado id: ${id} deletado com sucesso.` });
    try{
        const query = 'DELETE FROM chamados WHERE id = $1';
        const values = [id];
        await db.query(query, values);
        res.status(200).json({ message: `Chamado id: ${id} deletado com sucesso.` });
    }catch(error){
        res.status(500).json({ message: 'Erro ao deletar chamado.' });
        console.error(error);
    }
};

//t.i atualiza o status do chamado
export const atualizarStatusChamado = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;
    try{
        const query = 'UPDATE chamados SET status = $1 WHERE id_chamado = $2';
        const values = [status, id];
        await db.query(query, values);
        res.status(200).json({ message: `Status do chamado id: ${id} atualizado para ${status}.` });
    }catch(error){
        res.status(500).json({ message: 'Erro ao atualizar status do chamado.' });
        console.error(error);
    }
};