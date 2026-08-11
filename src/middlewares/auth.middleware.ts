import {type Request, type Response, type NextFunction} from 'express';
import jsonwebtoken from 'jsonwebtoken';

//verifica se estaá logado e se o token é valido, ja que ele reseta a cada 12h
export function autenticar(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({ message: 'Token não fornecido' });
    }

    try {
        const decoded = jsonwebtoken.verify(token, process.env.JWT_SECRET as string);
        req.usuario = decoded as {
            id_usuario: number;
            acesso: string;
        }
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token inválido' });
    }
};

//autorização de administração de TI, para acesso total
    export function autorizarTIAdmin(req: Request, res: Response, next: NextFunction) {
        if (req.usuario?.acesso === 'TI' || req.usuario?.acesso === 'TI_ADM') {
            next();
        } else {
            return res.status(403).json({ message: 'Acesso negado' });
        }
    };