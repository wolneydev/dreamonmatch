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

```bash
# Executar migrations
npm run migrate

# Executar seeds
npm run seed
```

