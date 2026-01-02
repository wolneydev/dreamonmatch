#!/usr/bin/env bash
set -euo pipefail

echo "Aguardando MySQL estar pronto..."
until mysqladmin ping -h mysql -P 3306 -u root -prootpassword --silent >/dev/null 2>&1; do
  echo "MySQL ainda não está pronto, aguardando..."
  sleep 2
done

echo "MySQL está pronto! Aplicando permissões..."

mysql -h mysql -P 3306 -u root -prootpassword <<'SQL'
CREATE USER IF NOT EXISTS 'dreamonmatch_user'@'%' IDENTIFIED BY 'dreamonmatch_password';

GRANT ALL PRIVILEGES ON dreamonmatch.* TO 'dreamonmatch_user'@'%';

GRANT CREATE, DROP, ALTER, INDEX, REFERENCES, CREATE VIEW, SHOW VIEW
ON *.* TO 'dreamonmatch_user'@'%';

FLUSH PRIVILEGES;

SHOW GRANTS FOR 'dreamonmatch_user'@'%';
SQL

echo "✅ Permissões aplicadas com sucesso!"
