# Scripts Docker para MySQL

## Conceder Permissões para Prisma Migrate

O Prisma Migrate precisa de permissões para criar um shadow database. Os scripts foram configurados para executar automaticamente.

### Execução Automática

Quando você executar `docker-compose up -d`, o serviço `mysql-setup` será executado automaticamente após o MySQL estar pronto e concederá todas as permissões necessárias.

### Se precisar executar manualmente

Se por algum motivo o script não executar automaticamente, você pode forçar a execução:

```bash
# Remover o container de setup (se existir)
docker-compose rm -f mysql-setup

# Executar o setup novamente
docker-compose up mysql-setup
```

### Verificar se funcionou

```bash
# Ver logs do mysql-setup
docker-compose logs mysql-setup

# Testar conexão diretamente
docker-compose exec mysql mysql -u dreamonmatch_user -pdreamonmatch_password dreamonmatch -e "SELECT 'Conexão OK!' AS status;"
```

### Solução de Problemas

Se ainda tiver problemas de acesso:

1. **Recriar o volume do MySQL** (isso apagará todos os dados):
   ```bash
   docker-compose down -v
   docker-compose up -d mysql
   # Aguardar alguns segundos
   docker-compose up mysql-setup
   ```

2. **Executar permissões manualmente no MySQL**:
   ```bash
   docker-compose exec mysql mysql -u root -prootpassword -e "GRANT ALL PRIVILEGES ON dreamonmatch.* TO 'dreamonmatch_user'@'%'; GRANT ALL PRIVILEGES ON dreamonmatch.* TO 'dreamonmatch_user'@'localhost'; GRANT ALL PRIVILEGES ON dreamonmatch.* TO 'dreamonmatch_user'@'127.0.0.1'; GRANT CREATE ON *.* TO 'dreamonmatch_user'@'%'; FLUSH PRIVILEGES;"
   ```

### Para WSL

Se você está usando WSL e ainda tem problemas, certifique-se de que:
- O MySQL está rodando: `docker-compose ps`
- O script foi executado: `docker-compose logs mysql-setup`
- A DATABASE_URL no `.env` está usando `localhost` ou `127.0.0.1`
