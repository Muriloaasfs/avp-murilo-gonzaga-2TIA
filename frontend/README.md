# Interface de Raças de Gatos

Frontend em React com Vite para consumir a API de Raças de Gatos.

## Pré-requisitos

- Node.js e npm instalados.
- Backend da API em execução em `http://localhost:3000` antes de abrir o frontend.

## Instalação e configuração

Dentro desta pasta, instale as dependências:

```bash
npm install
```

Copie o arquivo de exemplo para configurar a URL da API:

```bash
cp .env.example .env
```

O valor padrão é `VITE_API_URL=http://localhost:3000`. Altere-o em `.env` se o backend estiver em outro endereço.

## Executar

```bash
npm run dev
```

Abra no navegador o endereço informado pelo Vite, normalmente `http://localhost:5173`.

## Executando o projeto completo

A aplicação precisa de dois terminais abertos ao mesmo tempo:

1. **Backend**, na pasta raiz do projeto:
   ```bash
   npm start
   ```
   Aguarde a mensagem "Banco de dados conectado com sucesso!".

2. **Frontend**, nesta pasta (`frontend/`):
   ```bash
   npm run dev
   ```

Com os dois rodando, acesse `http://localhost:5173`. Se o backend não estiver ativo, as ações da interface mostram mensagem de falha de comunicação.

## Funcionalidades

- Cadastro e login de usuários.
- Listagem de raças de gatos.
- Cadastro, edição e exclusão de raças (após o login).
- Logout, que remove a sessão do navegador.