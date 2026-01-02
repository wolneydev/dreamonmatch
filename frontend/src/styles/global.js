import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  // Gradiente de fundo (será aplicado via LinearGradient)
  gradientContainer: {
    flex: 1,
  },
  
  // Gradiente para web (fallback)
  gradientContainerWeb: {
    flex: 1,
    background: 'linear-gradient(to bottom, #000000, #9D00FF)',
  },
  
  // Cores globais
  colors: {
    primary: '#9D00FF',
    pink: '#FF69B4', // Rosa para bordas
    white: '#FFFFFF',
    black: '#000000',
    placeholder: '#FFB6C1', // Rosa claro para placeholder
  },
  
  // Estilos de campos de entrada
  inputContainer: {
    marginBottom: 20,
  },
  
  inputLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  
  inputField: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(157, 0, 255, 0.3)', // Roxo escuro com transparência
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: '#FF69B4', // Rosa para borda
  },
  
  inputIcon: {
    marginRight: 12,
  },
  
  inputText: {
    flex: 1,
    color: '#FFB6C1', // Rosa claro para texto
    fontSize: 16,
  },
  
  // Botão
  button: {
    backgroundColor: '#9D00FF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  
  // Container principal
  container: {
    flex: 1,
    padding: 20,
  },
  
  // Títulos
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 32,
    opacity: 0.9,
  },
});

