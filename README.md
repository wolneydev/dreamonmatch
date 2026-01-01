# DreamOnMatch

Projeto completo com Backend em Node.js e Frontend em React Native.

## Estrutura do Projeto

```
dreamonmatch/
├── backend/          # API Backend (Node.js + Express)
├── frontend/         # App Mobile (React Native)
├── docker-compose.yml # Configuração Docker
└── Dockerfile        # Dockerfiles para cada serviço
```

## 🐳 Executando com Docker (Recomendado)

A forma mais fácil de executar o projeto é usando Docker Compose:

```bash
# 1. Configure os arquivos .env (veja SETUP_ENV.md)
cp backend/env.example.txt backend/.env
cp frontend/env.example.txt frontend/.env

# 2. Inicie todos os serviços
docker-compose up -d

# 3. Ver logs
docker-compose logs -f

# 4. Parar serviços
docker-compose down
```

**Serviços disponíveis:**
- **MySQL**: localhost:3306
- **Backend API**: http://localhost:3000
- **Frontend Expo**: http://localhost:19000 (Metro Bundler)
- **Frontend Web**: http://localhost:19006 (Versão Web)

Para mais detalhes, consulte [DOCKER.md](DOCKER.md) e [SETUP_ENV.md](SETUP_ENV.md).

## Backend

O backend está localizado em `backend/` e segue uma arquitetura organizada por responsabilidades:

- **controllers/**: Lógica de requisições HTTP
- **services/**: Lógica de negócio
- **models/**: Modelos de dados
- **routes/**: Definição de rotas
- **database/**: Migrations e seeds
- **config/**: Configurações (banco de dados, etc)
- **middlewares/**: Middlewares customizados
- **utils/**: Funções utilitárias

### Como executar o Backend

**Com Docker (Recomendado):**
```bash
docker-compose up backend
```

**Sem Docker:**
```bash
cd backend
npm install
cp env.example.txt .env  # Configure as variáveis (use localhost para DB_HOST)
npm run dev
```

## Frontend

O frontend está localizado em `frontend/` e segue uma arquitetura separando páginas, views e serviços:

- **pages/**: Páginas (screens) com lógica e estado
- **views/**: Componentes de apresentação
- **components/**: Componentes reutilizáveis
- **services/api/**: Conexão com API (separado por módulo)
- **routes/**: Configuração de rotas
- **config/**: Configurações (env, etc)
- **utils/**: Funções utilitárias
- **models/**: Modelos de dados

### Como executar o Frontend

**Com Docker (Recomendado):**
```bash
docker-compose up frontend
```

Após iniciar, você pode acessar:
- **Web**: Abra http://localhost:19006 no navegador
- **Emulador**: Conecte seu emulador/device ao servidor Expo

**Rodando no Emulador via Docker:**

1. **Android Emulator:**
   - Certifique-se de que o emulador está rodando
   - No terminal do container ou localmente, execute:
     ```bash
     docker exec -it dreamonmatch-frontend npx expo start --android
     ```
   - Ou escaneie o QR code exibido no terminal com o app Expo Go

2. **iOS Simulator (apenas macOS):**
   - Certifique-se de que o simulador está rodando
   - Execute:
     ```bash
     docker exec -it dreamonmatch-frontend npx expo start --ios
     ```

3. **Dispositivo Físico:**
   - Instale o app Expo Go no seu dispositivo
   - Certifique-se de que o dispositivo está na mesma rede
   - Escaneie o QR code exibido no terminal

**Sem Docker:**
```bash
cd frontend
npm install
cp env.example.txt .env  # Configure as variáveis
npm start          # Inicia o servidor Expo
npm run web        # Inicia apenas a versão web
npm run android    # Inicia no emulador Android
npm run ios        # Inicia no simulador iOS (apenas macOS)
```

## Módulos

Cada módulo segue o padrão:
- **Backend**: `routes/` → `controllers/` → `services/`
- **Frontend**: `pages/` → `views/` → `services/api/`

## Variáveis de Ambiente

Ambos os projetos possuem arquivos `env.example.txt` que devem ser copiados para `.env` e configurados conforme necessário.

**Importante:**
- Para Docker: use `DB_HOST=mysql` no backend e `API_BASE_URL=http://backend:3000/api` no frontend
- Para desenvolvimento local: use `DB_HOST=localhost` no backend e `API_BASE_URL=http://localhost:3000/api` no frontend

Consulte [SETUP_ENV.md](SETUP_ENV.md) para mais detalhes.

## 📚 Documentação Adicional

- [ESTRUTURA.md](ESTRUTURA.md) - Estrutura detalhada do projeto
- [DOCKER.md](DOCKER.md) - Guia completo de Docker
- [SETUP_ENV.md](SETUP_ENV.md) - Configuração de variáveis de ambiente

