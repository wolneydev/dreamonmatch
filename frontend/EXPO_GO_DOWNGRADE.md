# Expo Go - Compatibilidade com SDK 52

Este projeto usa **Expo SDK 52**. O Expo Go mais recente (SDK 53) é compatível, mas se você tiver problemas, pode usar o Expo Go compatível com SDK 52.

## Android

### Opção 1: Usar o link oficial do Expo (Recomendado)

1. **Desinstale o Expo Go atual** do seu dispositivo Android
2. Acesse [expo.dev/go](https://expo.dev/go) no navegador do seu dispositivo Android
3. O site detectará automaticamente seu dispositivo e oferecerá a versão correta do Expo Go
4. Siga as instruções para instalar a versão compatível com SDK 49

### Opção 2: Desinstalar e instalar versão específica via APK

1. **Desinstale o Expo Go atual** do seu dispositivo Android
2. Baixe o APK do Expo Go para SDK 49:
   - Versão recomendada: Expo Go 2.28.0 (compatível com SDK 49)
   - Procure por "Expo Go SDK 49 APK" no Google ou use sites confiáveis de APK
3. **Habilite instalação de fontes desconhecidas** nas configurações do Android:
   - Vá em **Configurações** > **Segurança** > **Fontes desconhecidas** (ou similar)
4. Instale o APK baixado

### Opção 3: Usar versão específica via comando ADB

Se você tem acesso ao ADB:

```bash
# Desinstalar versão atual
adb uninstall host.exp.exponent

# Instalar versão específica (substitua pelo caminho do APK)
adb install Expo-Go-2.28.0.apk
```

## iOS

⚠️ **IMPORTANTE**: Devido às restrições da plataforma iOS, **não é possível instalar versões anteriores do Expo Go em dispositivos físicos iOS**. Apenas a versão mais recente está disponível na App Store.

### Opções disponíveis para iOS:

### Opção 1: Usar Simulador iOS (Recomendado)

Se você está desenvolvendo em um Mac:

1. Instale o Xcode
2. Abra um simulador iOS
3. Execute o projeto no simulador:
   ```bash
   cd frontend
   npx expo start --ios
   ```
4. O simulador pode usar versões diferentes do Expo Go

### Opção 2: Atualizar o projeto para SDK 53

Como não é possível fazer downgrade no iOS, a melhor opção é atualizar o projeto:

```bash
cd frontend
npx expo upgrade 53
```

Veja a seção "Alternativa: Atualizar o projeto para SDK 53" abaixo para mais detalhes.

## Verificar a versão instalada

Após instalar, você pode verificar a versão do Expo Go:

1. Abra o app Expo Go
2. Vá em **Profile** (perfil) ou **Settings** (configurações)
3. A versão do SDK será exibida lá

## Versões compatíveis

- **Expo Go mais recente** - Compatível com SDK 52 e SDK 53
- O projeto está configurado para SDK 52, que é compatível com o Expo Go atual

## Status do Projeto

✅ **O projeto já está configurado para Expo SDK 52**, que é compatível com o Expo Go mais recente. Não é necessário fazer downgrade ou upgrade manualmente - o Docker faz tudo automaticamente!

## Se precisar atualizar para SDK 53 (futuro)

Se no futuro você quiser atualizar o projeto para SDK 53:

### Passo a passo:

1. **Fazer backup do projeto** (recomendado usar Git)

2. **Atualizar o Expo SDK**:
   ```bash
   cd frontend
   npx expo upgrade 53
   ```

3. **Verificar e corrigir dependências**:
   ```bash
   npx expo install --fix
   ```

4. **Atualizar o package.json**:
   - O comando `expo upgrade` deve atualizar automaticamente
   - Verifique se `"expo": "~53.0.0"` está no package.json

5. **Reinstalar dependências**:
   ```bash
   npm install
   ```

6. **Testar o projeto**:
   ```bash
   npm start
   ```

⚠️ **Atenção**: 
- Atualizar o SDK pode exigir atualizações em outras dependências
- Pode introduzir breaking changes
- Recomenda-se atualizar incrementalmente (SDK 49 → 50 → 51 → 52 → 53) para identificar problemas
- Teste todas as funcionalidades após a atualização

## Referências

- [Expo SDK 49 Release Notes](https://expo.dev/changelog/2023/09-18-sdk-49/)
- [Expo Go Downloads](https://expo.dev/tools)

