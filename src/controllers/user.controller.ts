import express, {request, response, type Request, type Response} from 'express';
import db from '../../database.js';

//post user
export const criarUsuario = async (req: Request, res: Response) => {
    const {nome ,acesso , email, senha} = req.body;
    const query = 'INSERT INTO usuarios (nome, acesso, email, senha) VALUES ($1, $2, $3, $4)';
    const values = [nome, acesso, email, senha];
    await db.query(query, values);
    res.status(201).json({ message: 'Usuário criado com sucesso!' });
};

//put usuario
export const atualizarUsuario = async (req: Request, res: Response) => {
    const { id } = req.params;
    const query = 'UPDATE usuarios SET nome = $1, acesso = $2, email = $3, senha = $4 WHERE id_usuario = $5';
    const values = [req.body.nome, req.body.acesso, req.body.email, req.body.senha, id];
    await db.query(query, values);
    res.status(200).json({ message: `Usuário com ID ${id} atualizado com sucesso!` });
};

//delete usuario
export const deletarUsuario = async (req: Request, res: Response) => {
    const { id } = req.params;
    const query = 'DELETE FROM usuarios WHERE id_usuario = $1';
    const values = [id];
    await db.query(query, values);
    res.status(200).json({ message: `Usuário com ID ${id} deletado com sucesso!` });
};