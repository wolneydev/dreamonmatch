CREATE USER IF NOT EXISTS 'dreamonmatch_user'@'%' IDENTIFIED BY 'dreamonmatch_password';

GRANT ALL PRIVILEGES ON dreamonmatch.* TO 'dreamonmatch_user'@'%';

-- Prisma shadow db + migrações
GRANT CREATE, DROP, ALTER, INDEX, REFERENCES, CREATE VIEW, SHOW VIEW
ON *.* TO 'dreamonmatch_user'@'%';

FLUSH PRIVILEGES;
