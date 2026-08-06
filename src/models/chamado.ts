export interface Chamado {
    id: number;
    categoria: "Suporte" | "Financeiro" | "RH" | "TI";
    assunto: string;
    descricao: string;
    status: "Aberto" | "Em andamento" | "Fechado" | "Concluido";
};