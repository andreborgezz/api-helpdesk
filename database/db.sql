DROP TYPE IF EXISTS tipo_acesso CASCADE;
DROP TYPE IF EXISTS tipo_categoria CASCADE;
DROP TYPE IF EXISTS tipo_status CASCADE;

CREATE TYPE tipo_acesso AS ENUM ('Funcionario', 'TI');
ALTER TYPE tipo_acesso ADD VALUE IF NOT EXISTS 'TI_ADM'; //adicionando mais um enum para poder gerenciar acessos
CREATE TYPE tipo_categoria AS ENUM ('Software', 'Perifericos', 'Outros');
CREATE TYPE tipo_status AS ENUM ('Aberto', 'Em andamento', 'Fechado', 'Concluido');

CREATE TABLE usuarios (
    id_usuario UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    acesso tipo_acesso,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL
);

CREATE TABLE chamados (
    id_chamado UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_usuario UUID NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    categoria tipo_categoria NOT NULL,
    assunto VARCHAR(255) NOT NULL,
    descricao TEXT NOT NULL,
    status tipo_status NOT NULL
);

//criando divisões por setor e cargo
alter table usuarios add column setor varchar(50);
alter table usuarios add column cargo varchar(50);