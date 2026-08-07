import express, {request, response, type Request, type Response} from 'express';
import db from '../../database.js';

//post user
export const criarUsuario = async (req: Request, res: Response) => {
    const {nome , email, senha} = req.body;
    const query = 'INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3)';
    const values = [nome, email, senha];
    await db.query(query, values);
    res.status(201).json({ message: 'Usuário criado com sucesso!' });
};

//put usuario
export const atualizarUsuario = async (req: Request, res: Response) => {
    const { id } = req.params;
    const query = 'UPDATE usuarios SET nome = $1, email = $2, senha = $3 WHERE id = $4';
    const values = [req.body.nome, req.body.email, req.body.senha, id];
    await db.query(query, values);
    res.status(200).json({ message: `Usuário com ID ${id} atualizado com sucesso!` });
};

//delete usuario
export const deletarUsuario = async (req: Request, res: Response) => {
    const { id } = req.params;
    const query = 'DELETE FROM usuarios WHERE id = $1';
    const values = [id];
    await db.query(query, values);
    res.status(200).json({ message: `Usuário com ID ${id} deletado com sucesso!` });
};