Autenticação implementada
Stack: bcryptjs (hash de senha) + jsonwebtoken (JWT)

Cadastro (POST /api/usuario)
Senha nunca fica em texto puro. No criarUsuario, ela passa por bcrypt.hash(senha, 10) antes do INSERT, e é o hash que vai pro banco.

Login (POST /api/login)
Arquivos: src/controllers/auth.controller.ts + src/routes/auth.routes.ts.

Fluxo do loginUsuario:

Recebe email e senha.
Busca usuário pelo email.
Não achou → 401 com mensagem genérica ("credenciais inválidas").
Achou → compara senha com bcrypt.compare.
Não bateu → mesmo 401, mesma mensagem do passo 3 (propositalmente — evita vazar se o email existe ou não).
Bateu → gera JWT com jsonwebtoken.sign({ id_usuario, acesso }, JWT_SECRET, { expiresIn: '12h' }).
Retorna { token }.
Payload do token só tem id_usuario e acesso — nunca senha/hash, porque JWT é assinado, não criptografado (qualquer um lê o conteúdo se tiver o token).

JWT_SECRET fica no .env, nunca no código.

Middleware de autenticação — autenticar
Arquivo: src/middlewares/auth.middleware.ts.

Lê Authorization: Bearer <token>.
Sem token → 401.
jsonwebtoken.verify() em try/catch → token inválido/expirado → 401.
Válido → salva payload em req.usuario e chama next().
Middleware de autorização — autorizarTIAdmin
Mesmo arquivo, roda depois de autenticar.

req.usuario?.acesso === 'TI_ADM' → next().
Senão → 403 (não 401, porque já sabemos quem é o usuário — ele só não tem permissão).
Uso: usuarioRoutes.post('/usuario', autenticar, autorizarTIAdmin, criarUsuario);

Extensão de tipos
src/types/express.d.ts — declara req.usuario?: { id_usuario: number; acesso: string } via declaration merging na interface Express.Request, pra TS aceitar a propriedade sem usar any.

Papéis (tipo_acesso)
'Funcionario' | 'TI' | 'TI_ADM' — só TI_ADM pode cadastrar novos usuários.

Pendências
Proteger PUT/DELETE /usuario e rotas de chamado com autenticar.
Resolver bootstrap do primeiro TI_ADM.
Validação de entrada (email, tamanho de senha).