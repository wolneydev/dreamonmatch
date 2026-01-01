# Configuração de Variáveis de Ambiente

## 📝 Criando arquivos .env

### Backend

1. Copie o arquivo de exemplo:
```bash
cp backend/env.example.txt backend/.env
```

2. Edite o arquivo `backend/.env` com os seguintes valores:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration (MySQL)
# Para Docker: use mysql como host
# Para desenvolvimento local: use localhost
DB_HOST=mysql
DB_PORT=3306
DB_NAME=dreamonmatch
DB_USER=dreamonmatch_user
DB_PASSWORD=dreamonmatch_password

# API Configuration
API_VERSION=v1
```

**Nota**: Quando executando com Docker, use `DB_HOST=mysql`. Para desenvolvimento local (fora do Docker), use `DB_HOST=localhost`.

### Frontend

1. Copie o arquivo de exemplo:
```bash
cp frontend/env.example.txt frontend/.env
```

2. Edite o arquivo `frontend/.env` com os seguintes valores:

**Para Docker:**
```env
# API Configuration
API_BASE_URL=http://backend:3000/api
API_VERSION=v1

# App Configuration
APP_NAME=DreamOnMatch
```

**Para desenvolvimento local (fora do Docker):**
```env
# API Configuration
API_BASE_URL=http://localhost:3000/api
API_VERSION=v1

# App Configuration
APP_NAME=DreamOnMatch
```

## 🔐 Valores Padrão do Docker Compose

O `docker-compose.yml` já está configurado com os seguintes valores:

### MySQL
- **Database**: dreamonmatch
- **User**: dreamonmatch_user
- **Password**: dreamonmatch_password
- **Root Password**: rootpassword
- **Port**: 3306

### Backend
- **Port**: 3000
- **API Base**: http://localhost:3000/api

### Frontend
- **Ports**: 19000, 19001, 19002

## 🚀 Uso

### Com Docker

As variáveis de ambiente são automaticamente carregadas do `docker-compose.yml` e dos arquivos `.env` se existirem.

### Sem Docker (Desenvolvimento Local)

1. Crie os arquivos `.env` conforme descrito acima
2. Use `localhost` como host do banco de dados
3. Use `http://localhost:3000/api` como URL da API no frontend

## ⚠️ Segurança

- **NUNCA** commite arquivos `.env` no Git
- Os arquivos `.env` já estão no `.gitignore`
- Use valores diferentes em produção
- Para produção, use secrets management (AWS Secrets Manager, Azure Key Vault, etc.)

