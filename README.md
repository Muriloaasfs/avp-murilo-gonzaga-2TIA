# API de Raças de Gatos

API REST para cadastrar, consultar, atualizar e excluir raças de gatos, com cadastro e login de usuários por JWT. Projeto da AV1 do 3º bimestre.

## Tecnologias

- Node.js
- Express 5
- Prisma 7 com MariaDB/MySQL
- JWT (`jsonwebtoken`) e senhas com hash (`bcryptjs`)
- Swagger (`swagger-jsdoc` e `swagger-ui-express`)
- CORS (`cors`)

## Pré-requisitos

- Node.js 20 ou superior
- MariaDB ou MySQL instalado e em execução
- Insomnia ou Postman para testar as rotas (opcional)

## Instalação

```bash
git clone https://github.com/Muriloaasfs/avp-murilo-gonzaga-2TIA.git
cd avp-murilo-gonzaga-2TIA
npm install
```

## Configuração do banco de dados

Crie o banco e um usuário com permissão para ele. No console do MariaDB (`sudo mysql` no Linux):

```sql
CREATE DATABASE dwb_murilo_gonzaga_2tia;
CREATE USER 'SEU_USUARIO'@'localhost' IDENTIFIED BY '15042010';
GRANT ALL PRIVILEGES ON *.* TO 'SEU_USUARIO'@'localhost';
FLUSH PRIVILEGES;
```

O `GRANT` amplo é necessário para o `prisma migrate dev`, que cria um banco temporário ao gerar as migrations.

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto a partir do `.env.example`:

```bash
cp .env.example .env
```

Preencha as variáveis:

```env
DATABASE_URL="mysql://SEU_USUARIO:SUA_SENHA@localhost:3306/dwb_murilo_gonzaga_2tia"
JWT_SECRET="uma_chave_secreta_longa_e_dificil_de_adivinhar"
PORT=3000
```

| Variável | Descrição |
|---|---|
| `DATABASE_URL` | Endereço de conexão com o banco (usuário, senha, host, porta e nome do banco). |
| `JWT_SECRET` | Chave usada para assinar e validar os tokens JWT. Não compartilhe este valor. |
| `PORT` | Porta em que a API vai rodar. Padrão: 3000. |

O arquivo `.env` não deve ser enviado ao repositório.

## Banco de dados

Aplique as migrations e gere o client do Prisma:

```bash
npx prisma migrate dev
npx prisma generate
```

As tabelas criadas são `racas` (raças de gatos) e `usuarios` (usuários da API).

## Execução

```bash
npm start
```

Para desenvolvimento, com reinício automático ao salvar arquivos:

```bash
npm run dev
```

Quando o servidor estiver no ar, aparecem as mensagens de conexão com o banco e de inicialização. Os endereços são:

- API: `http://localhost:3000`
- Documentação Swagger: `http://localhost:3000/api-docs`

## Rotas

### Usuários

| Método | Rota | Autenticação | Descrição |
|---|---|---|---|
| POST | `/auth/cadastro` | Não | Cadastra um usuário com `nome`, `email` e `senha`. Retorna 409 se o email já existir. |
| POST | `/auth/login` | Não | Faz login com `email` e `senha` e retorna um `token` JWT. Retorna 401 se as credenciais estiverem erradas. |

### Raças de gatos

| Método | Rota | Autenticação | Descrição |
|---|---|---|---|
| GET | `/racas` | Não | Lista todas as raças. |
| GET | `/racas/:id` | Não | Busca uma raça pelo id. Retorna 404 se não existir. |
| POST | `/racas` | Sim | Cadastra uma raça. Retorna 400 se algum campo estiver inválido. |
| PATCH | `/racas/:id` | Sim | Atualiza um ou mais campos de uma raça. Retorna 404 se não existir. |
| DELETE | `/racas/:id` | Sim | Exclui uma raça. Retorna 404 se não existir. |

Os campos de uma raça são: `nome`, `origem`, `temperamento`, `pelagem`, `tamanho` (todos texto) e `expectativaVidaAnos` (número inteiro).

## Autenticação

As rotas marcadas como "Sim" exigem um token JWT no cabeçalho:

```
Authorization: Bearer SEU_TOKEN
```

O token é obtido no `/auth/login` e expira em 1 hora. Sem token, ou com token inválido ou expirado, a API responde 401.

## Exemplos

Cadastro de usuário:

```bash
curl -X POST http://localhost:3000/auth/cadastro \
  -H "Content-Type: application/json" \
  -d '{"nome": "Murilo", "email": "murilo@teste.com", "senha": "123456"}'
```

Login:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "murilo@teste.com", "senha": "123456"}'
```

Cadastro de raça (com token):

```bash
curl -X POST http://localhost:3000/racas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{"nome": "Persa", "origem": "Irã", "temperamento": "Calmo e carinhoso", "pelagem": "Longa", "tamanho": "Médio", "expectativaVidaAnos": 15}'
```

## Testes

Os endpoints foram testados com o Insomnia, cobrindo:

- Cadastro e login de usuários, incluindo email repetido (409) e senha errada (401).
- Listagem, busca, cadastro, atualização e exclusão de raças.
- Acesso a rotas protegidas sem token (401) e com token válido.
- Busca e atualização de raça inexistente (404).
- Persistência: os dados continuam disponíveis após reiniciar o servidor.

## Estrutura do projeto

```
src/
├── server.js              # Ponto de entrada da aplicação
├── config/
│   ├── prisma.js          # Instância única do Prisma Client
│   └── swagger.js         # Configuração da documentação Swagger
├── routes/                # Definição das rotas
├── controllers/           # Tratamento das requisições e respostas
├── models/                # Acesso ao banco de dados com Prisma
└── middlewares/
    └── autenticar.js      # Verificação do token JWT
prisma/
├── schema.prisma          # Modelos do banco
└── migrations/            # Histórico de alterações do banco
```