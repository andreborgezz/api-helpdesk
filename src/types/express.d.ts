import express from 'express';

declare global {
    namespace Express {
        interface Request {
            usuario?: {
                id_usuario: number;
                acesso: string;
            };
        }
    }
}