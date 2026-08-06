export interface Chamado {
    id: number;
    categoria: "Software" | "Perifericos" | "Suporte";
    assunto: string;
    descricao: string;
    status: "Aberto" | "Em andamento" | "Fechado" | "Concluido";
};