# Atualização para Expo SDK 52

## Mudanças Realizadas

### ✅ Arquivos Atualizados

1. **package.json**
   - Expo atualizado de `~49.0.0` para `~52.0.0`
   - React atualizado de `18.2.0` para `18.3.1`
   - React Native atualizado de `0.72.6` para `0.76.5`
   - React DOM atualizado de `18.2.0` para `18.3.1`
   - React Native Web atualizado de `~0.19.6` para `~0.20.0`
   - Dependências do Expo atualizadas para versões compatíveis com SDK 52:
     - `@react-navigation/native`: `^6.1.18`
     - `@react-navigation/stack`: `^6.4.1`
     - `react-native-screens`: `~4.16.0`
     - `react-native-safe-area-context`: `~5.6.0`
     - `react-native-gesture-handler`: `~2.28.0`
     - `expo-linear-gradient`: `~15.0.8`

2. **app.json**
   - SDK version atualizado de `49.0.0` para `52.0.0`

3. **entrypoint.sh**
   - Adicionado upgrade automático do Expo SDK para versão 52
   - Adicionada verificação e correção automática de dependências
   - Adicionada reinstalação de dependências após upgrade
   - Adicionada verificação de versão do Expo SDK instalado

## 🚀 Como Usar

### Não é necessário rodar comandos manualmente!

O Docker faz tudo automaticamente:

1. **Inicie o container:**
   ```bash
   docker-compose up frontend
   ```

2. **O entrypoint.sh automaticamente:**
   - Limpa e instala as dependências
   - Faz upgrade do Expo SDK para 52
   - Corrige todas as dependências para versões compatíveis
   - Reinstala tudo corretamente
   - Inicia o servidor Expo em modo tunnel

3. **Escaneie o QR code** que aparecerá no terminal com o Expo Go (versão mais recente)

## 📱 Compatibilidade

- ✅ Expo Go mais recente (SDK 53) - **Compatível**
- ✅ Expo Go SDK 52 - **Compatível**
- ✅ iOS e Android - **Suportados**

## ⚠️ Notas Importantes

- O processo de upgrade é automático e não requer intervenção manual
- Se houver problemas, o script continuará tentando e mostrará avisos
- Todas as dependências são atualizadas automaticamente para versões compatíveis
- O projeto está pronto para uso imediato após o build do Docker

## 🔄 Se precisar reconstruir

```bash
# Reconstruir o container do frontend
docker-compose build frontend

# Ou reconstruir tudo
docker-compose build

# Iniciar
docker-compose up frontend
```

