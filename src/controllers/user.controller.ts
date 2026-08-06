import express, {request, response, type Request, type Response} from 'express';

//post user
export const criarUsuario = async (req: Request, res: Response) => {
    const {nome , email, senha} = req.body;

    //usuario criado
    res.status(201).json({ message: 'Usuário criado com sucesso!' });
};

//put usuario
export const atualizarUsuario = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { nome, email, senha } = req.body;

    res.status(200).json({ message: `Usuário com ID ${id} atualizado com sucesso!` });
};

//delete usuario
export const deletarUsuario = async (req: Request, res: Response) => {
    const { id } = req.params;

    res.status(200).json({ message: `Usuário com ID ${id} deletado com sucesso!` });
};