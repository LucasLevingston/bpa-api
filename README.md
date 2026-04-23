# BPA API

API Fastify + Prisma para o projeto BPA, com autenticação, recuperação de senha, Swagger em desenvolvimento e suíte de testes de integração.

## Stack

- Fastify
- Prisma 7 com PostgreSQL
- JWT para autenticação
- Zod para validação
- Vitest para testes de integração
- Docker para deploy na AWS

## Requisitos

- Node.js 22
- PostgreSQL
- Variáveis de ambiente configuradas

## Variáveis de ambiente

Crie um arquivo `.env` com os valores abaixo:

```env
PORT=3000
HOST=0.0.0.0
NODE_ENV=development
JWT_SECRET_KEY=uma-chave-forte
DATABASE_URL=postgresql://user:password@host:5432/database?schema=public
FRONTEND_URL=http://localhost:3001

# Opcionais para recuperação de senha por e-mail
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=
```

## Rodar localmente

```bash
npm install
npx prisma db push
npm run dev
```

O servidor sobe em `http://localhost:3000` por padrão.

## Scripts

- `npm run dev` - executa a API em modo desenvolvimento com reload
- `npm start` - inicia a API
- `npm run generate` - gera o client do Prisma
- `npm test` - executa os testes de integração
- `npm run test:watch` - executa os testes em modo watch
- `npm run seed` - executa o seed do banco

## Banco de dados

Depois de alterar o schema do Prisma:

```bash
npx prisma db push
```

Se quiser regenerar o client manualmente:

```bash
npm run generate
```

## Deploy na AWS

A forma mais simples de publicar este projeto na AWS é com Docker, usando ECS Fargate ou App Runner.

### 1. Criar o banco

Use Amazon RDS com PostgreSQL e copie a connection string para `DATABASE_URL`.

### 2. Build da imagem

```bash
docker build -t bpa-api .
```

### 3. Publicar no ECR

```bash
aws ecr create-repository --repository-name bpa-api
aws ecr get-login-password --region sa-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.sa-east-1.amazonaws.com
docker tag bpa-api:latest <account-id>.dkr.ecr.sa-east-1.amazonaws.com/bpa-api:latest
docker push <account-id>.dkr.ecr.sa-east-1.amazonaws.com/bpa-api:latest
```

### 4. Criar o serviço

- Use ECS Fargate ou App Runner com a imagem do ECR.
- Exponha a porta `3000`.
- Configure as variáveis de ambiente da aplicação.
- Use `GET /help` como health check.

### 5. Variáveis obrigatórias na AWS

- `NODE_ENV=production`
- `PORT=3000`
- `HOST=0.0.0.0`
- `JWT_SECRET_KEY`
- `DATABASE_URL`
- `FRONTEND_URL`

### 6. Migrações

Antes do primeiro start em produção, aplique o schema no banco com:

```bash
npx prisma db push
```

Se preferir, rode esse comando em uma etapa separada do pipeline ou em um task/job antes de subir a nova versão.

## Endpoints principais

- `GET /help` - health check simples
- `POST /auth/register` - cadastro
- `POST /auth/login` - login
- `GET /auth/me` - usuário logado
- `POST /auth/refresh` - renovar token
- `POST /auth/forgot-password` - iniciar recuperação de senha
- `POST /auth/reset-password` - redefinir senha

## Desenvolvimento

Em `NODE_ENV=development`, a documentação Swagger fica disponível em `/docs`.

## Observações

- O projeto usa `0.0.0.0` como host de execução, o que funciona bem em container e AWS.
- Em ambiente de produção, defina `JWT_SECRET_KEY` com um valor forte e aleatório.
- Se o SMTP não estiver configurado, a recuperação de senha em ambiente não produção apenas registra a URL no log.