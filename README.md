# Blog Backend

API REST para sistema de blog com autenticação JWT.

## Tecnologias
- Node.js + Express
- TypeScript
- MySQL
- JWT + Bcrypt

## Como rodar

### Pré-requisitos
- Node.js instalado
- MySQL instalado

### Instalação

1. Clone o repositório:
git clone https://github.com/willianjsilva-dev/blog-beckend.git
cd blog-beckend

2. Instale as dependências:
npm install

3. Configure o banco de dados:
- Importe o arquivo `dump.sql` no MySQL Workbench
- Crie um arquivo `.env` na raiz com as variáveis:

PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=blog_db
JWT_SECRET=segredo_super_secreto_123

4. Rode o servidor:
npm run dev

## Rotas

### Auth
- POST /auth/register — Cadastro de usuário
- POST /auth/login — Login e geração de token

### Articles
- GET /articles — Listar todos os artigos
- GET /articles/:id — Buscar artigo por ID
- POST /articles — Criar artigo (autenticado)
- PUT /articles/:id — Editar artigo (autenticado)
- DELETE /articles/:id — Deletar artigo (autenticado)
