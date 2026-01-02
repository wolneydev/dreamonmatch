# Prisma Migrations e Seeds

Este diretório contém as configurações do Prisma para o projeto.

## Estrutura

- `schema.prisma` - Schema do banco de dados com todos os modelos
- `migrations/` - Migrations geradas automaticamente pelo Prisma
- `seed.js` - Arquivo de seed separado das migrations

## Comandos Disponíveis

### Migrations

```bash
# Criar uma nova migration (desenvolvimento)
npm run migrate

# Aplicar migrations em produção
npm run migrate:deploy

# Resetar o banco e aplicar todas as migrations
npm run migrate:reset

# Gerar o Prisma Client após mudanças no schema
npm run prisma:generate
```

### Seeds

```bash
# Executar seeds
npm run seed

# Seeds são executados automaticamente após migrate:reset
```

### Prisma Studio

```bash
# Abrir interface visual do banco de dados
npm run prisma:studio
```

## Modelos

### User (Usuários)
- `id` - ID único (auto-incremento)
- `email` - Email único
- `name` - Nome (opcional)
- `createdAt` - Data de criação
- `updatedAt` - Data de atualização

### Pergunta (Perguntas)
- `id` - ID único (auto-incremento)
- `userId` - ID do usuário (foreign key, opcional)
- `descricao` - Descrição da pergunta (texto)
- `sugereJustificativa` - Boolean indicando se sugere justificativa para resposta
- `createdAt` - Data de criação
- `updatedAt` - Data de atualização
- `respostas` - Relação one-to-many com Resposta (uma pergunta pode ter N respostas)

### PerguntasSugeridas (Perguntas Sugeridas pelo App)
- `id` - ID único (auto-incremento)
- `descricao` - Descrição da pergunta (texto)
- `sugereJustificativa` - Boolean indicando se sugere justificativa para resposta
- `createdAt` - Data de criação
- `updatedAt` - Data de atualização
- `respostasSugeridas` - Relação one-to-many com RespostasSugeridas (uma pergunta sugerida pode ter N respostas sugeridas)

### Resposta (Respostas)
- `id` - ID único (auto-incremento)
- `perguntaId` - ID da pergunta (foreign key, obrigatório)
- `descricao` - Descrição da resposta (texto, opcional)
- `createdAt` - Data de criação
- `updatedAt` - Data de atualização
- `pergunta` - Relação many-to-one com Pergunta
- `respostasUsuario` - Relação one-to-many com RespostaUsuario

### RespostasSugeridas (Respostas Sugeridas)
- `id` - ID único (auto-incremento)
- `perguntaSugeridaId` - ID da pergunta sugerida (foreign key, obrigatório)
- `descricao` - Descrição da resposta (texto, opcional)
- `createdAt` - Data de criação
- `updatedAt` - Data de atualização
- `perguntaSugerida` - Relação many-to-one com PerguntasSugeridas

### RespostaUsuario (Respostas de Usuários)
- `id` - ID único (auto-incremento)
- `userId` - ID do usuário que respondeu (foreign key, obrigatório)
- `respostaId` - ID da resposta selecionada (foreign key, obrigatório)
- `justificativa` - Justificativa da resposta (texto, opcional)
- `createdAt` - Data de criação
- `updatedAt` - Data de atualização
- `user` - Relação many-to-one com User
- `resposta` - Relação many-to-one com Resposta

## Relações

- **User** → **Pergunta**: Um usuário pode ter N perguntas (opcional)
- **User** → **RespostaUsuario**: Um usuário pode ter N respostas (obrigatório)
- **Pergunta** → **Resposta**: Uma pergunta pode ter N respostas (obrigatório)
- **PerguntasSugeridas** → **RespostasSugeridas**: Uma pergunta sugerida pode ter N respostas sugeridas (obrigatório)
- **Resposta** → **RespostaUsuario**: Uma resposta pode ter N respostas de usuários (obrigatório)

## Configuração

Certifique-se de que o arquivo `.env` contém a variável `DATABASE_URL`:

```
DATABASE_URL="mysql://user:password@host:port/database"
```

