# Docker Setup - DreamOnMatch

Este documento descreve como executar o projeto usando Docker e Docker Compose.

## 📋 Pré-requisitos

- Docker instalado
- Docker Compose instalado

## 🚀 Executando o Projeto

### 1. Iniciar todos os serviços

```bash
docker-compose up -d
```

Este comando irá:
- Criar e iniciar o container MySQL
- Criar e iniciar o container do Backend
- Criar e iniciar o container do Frontend

### 2. Ver logs

```bash
# Ver todos os logs
docker-compose logs -f

# Ver logs de um serviço específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql
```

### 3. Parar os serviços

```bash
docker-compose down
```

### 4. Parar e remover volumes (limpar dados do banco)

```bash
docker-compose down -v
```

## 🏗️ Serviços

### MySQL Database
- **Porta**: 3306
- **Host**: localhost (fora do Docker) ou `mysql` (dentro do Docker)
- **Database**: dreamonmatch
- **User**: dreamonmatch_user
- **Password**: dreamonmatch_password
- **Root Password**: rootpassword

### Backend API
- **Porta**: 3000
- **URL**: http://localhost:3000
- **Health Check**: http://localhost:3000/health
- **API Base**: http://localhost:3000/api

### Frontend (React Native)
- **Porta**: 19000, 19001, 19002
- **URL**: http://localhost:19000

## 🔧 Configuração

### Variáveis de Ambiente

As variáveis de ambiente são configuradas no `docker-compose.yml`. Para desenvolvimento local, você pode:

1. **Backend**: Copiar `backend/env.example.txt` para `backend/.env` e ajustar
2. **Frontend**: Copiar `frontend/env.example.txt` para `frontend/.env` e ajustar

### Conectando ao MySQL

**De dentro do Docker (backend):**
```
DB_HOST=mysql
DB_PORT=3306
```

**De fora do Docker (desenvolvimento local):**
```
DB_HOST=localhost
DB_PORT=3306
```

### Conectando Frontend ao Backend

**De dentro do Docker:**
```
API_BASE_URL=http://backend:3000/api
```

**De fora do Docker (desenvolvimento local):**
```
API_BASE_URL=http://localhost:3000/api
```

## 🛠️ Comandos Úteis

### Rebuild dos containers

```bash
docker-compose build
docker-compose up -d
```

### Rebuild forçado (sem cache)

```bash
docker-compose build --no-cache
docker-compose up -d
```

### Executar comandos dentro dos containers

```bash
# Backend
docker-compose exec backend npm run migrate
docker-compose exec backend npm run seed

# Frontend
docker-compose exec frontend npm install

# MySQL
docker-compose exec mysql mysql -u dreamonmatch_user -pdreamonmatch_password dreamonmatch
```

### Ver status dos containers

```bash
docker-compose ps
```

### Reiniciar um serviço específico

```bash
docker-compose restart backend
docker-compose restart frontend
docker-compose restart mysql
```

## 📊 Volumes

Os seguintes volumes são criados:

- `mysql_data`: Dados persistentes do MySQL

## 🔍 Troubleshooting

### Porta já em uso

Se alguma porta estiver em uso, você pode alterar no `docker-compose.yml`:

```yaml
ports:
  - "3001:3000"  # Mude 3000 para 3001
```

### Limpar tudo e começar do zero

```bash
docker-compose down -v
docker system prune -a
docker-compose up -d --build
```

### Verificar logs de erro

```bash
docker-compose logs backend | grep -i error
docker-compose logs frontend | grep -i error
docker-compose logs mysql | grep -i error
```

## 🎯 Desenvolvimento

Para desenvolvimento, você pode usar volumes para hot-reload:

```yaml
volumes:
  - ./backend:/app
  - /app/node_modules
```

Isso permite que mudanças no código sejam refletidas imediatamente sem rebuild.

## 📝 Notas

- O MySQL leva alguns segundos para inicializar. O backend aguarda o MySQL estar saudável antes de iniciar.
- O frontend depende do backend estar rodando.
- Para produção, considere usar variáveis de ambiente mais seguras e não expor portas desnecessárias.

