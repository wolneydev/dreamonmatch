#!/bin/bash
# Script para reconstruir e reiniciar o frontend

echo "🛑 Parando o container do frontend..."
docker-compose stop frontend

echo "🗑️  Removendo o container antigo..."
docker-compose rm -f frontend

echo "🔨 Reconstruindo a imagem do frontend..."
docker-compose build --no-cache frontend

echo "🚀 Iniciando o frontend..."
docker-compose up -d frontend

echo "📋 Verificando logs..."
docker-compose logs -f frontend

