create table usuarios (
    id int primary key auto_increment,
    nome varchar(255) not null,
    email varchar(255) not null unique,
    senha varchar(255) not null
);

create table chamados (
    id int primary key auto_increment,
    categoria enum('Software', 'Perifericos', 'Outros') not null,
    assunto varchar(255) not null,
    descricao text not null,
    status enum('Aberto', 'Em andamento', 'Fechado', 'Concluido') not null
);