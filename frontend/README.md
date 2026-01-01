# DreamOnMatch Frontend

Frontend desenvolvido em React Native.

## Estrutura do Projeto

```
frontend/
├── src/
│   ├── pages/            # Páginas (screens) - lógica e estado
│   ├── views/             # Views (componentes de apresentação)
│   ├── components/        # Componentes reutilizáveis
│   ├── services/
│   │   └── api/          # Conexão com API (separado por módulo)
│   ├── routes/            # Configuração de rotas
│   ├── config/            # Configurações (env, etc)
│   ├── utils/             # Funções utilitárias
│   └── models/            # Modelos de dados
├── .env.example           # Exemplo de variáveis de ambiente
├── package.json
└── README.md
```

## Instalação

```bash
npm install
# ou
yarn install
```

## Configuração

1. Copie o arquivo `.env.example` para `.env`
2. Configure as variáveis de ambiente no arquivo `.env`

## Execução

```bash
# iOS
npm run ios
# ou
yarn ios

# Android
npm run android
# ou
yarn android
```

## Estrutura de Módulos

Cada módulo deve seguir a seguinte estrutura:
- `pages/[ModuleName]/index.js` - Lógica e estado
- `views/[ModuleName]/index.js` - Apresentação
- `services/api/[module].api.js` - Chamadas de API

