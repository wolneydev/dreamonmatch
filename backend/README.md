# DreamOnMatch Backend

Backend API desenvolvido em Node.js com Express.

## Estrutura do Projeto

```
backend/
├── src/
│   ├── config/          # Configurações (database, etc)
│   ├── controllers/      # Controllers (lógica de requisições)
│   ├── services/         # Services (lógica de negócio)
│   ├── models/           # Models (modelos de dados)
│   ├── routes/           # Rotas da API
│   ├── middlewares/      # Middlewares customizados
│   ├── database/
│   │   ├── migrations/   # Migrations do banco de dados
│   │   └── seeds/        # Seeds do banco de dados
│   └── utils/            # Utilitários
├── .env.example          # Exemplo de variáveis de ambiente
├── package.json
└── README.md
```

## Instalação

```bash
npm install
```

## Configuração

1. Copie o arquivo `.env.example` para `.env`
2. Configure as variáveis de ambiente no arquivo `.env`

## Execução

```bash
# Desenvolvimento
npm run dev

# Produção
npm start
```

## Migrations e Seeds

O projeto usa Prisma para gerenciar migrations e seeds.

```bash
# Instalar dependências (incluindo Prisma)
npm install

# Gerar Prisma Client
npm run prisma:generate

# Criar e aplicar migrations
npm run migrate

# Executar seeds
npm run seed

# Abrir Prisma Studio (interface visual do banco)
npm run prisma:studio
```

Para mais detalhes sobre Prisma, consulte [prisma/README.md](prisma/README.md).

