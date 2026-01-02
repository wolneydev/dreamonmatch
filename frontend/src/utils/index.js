// Utility functions

// Format date
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('pt-BR');
};

// Format currency
export const formatCurrency = (value) => {
  if (!value) return 'R$ 0,00';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Mask date input (DD/MM/AAAA)
export const maskDate = (text) => {
  // Remove tudo que não é número
  const numbers = text.replace(/\D/g, '');
  
  // Limita a 8 dígitos
  const limitedNumbers = numbers.slice(0, 8);
  
  // Aplica a máscara
  if (limitedNumbers.length <= 2) {
    return limitedNumbers;
  } else if (limitedNumbers.length <= 4) {
    return `${limitedNumbers.slice(0, 2)}/${limitedNumbers.slice(2)}`;
  } else {
    return `${limitedNumbers.slice(0, 2)}/${limitedNumbers.slice(2, 4)}/${limitedNumbers.slice(4, 8)}`;
  }
};

// Mask time input (HH:MM)
export const maskTime = (text) => {
  // Remove tudo que não é número
  const numbers = text.replace(/\D/g, '');
  
  // Limita a 4 dígitos
  const limitedNumbers = numbers.slice(0, 4);
  
  // Aplica a máscara
  if (limitedNumbers.length <= 2) {
    return limitedNumbers;
  } else {
    return `${limitedNumbers.slice(0, 2)}:${limitedNumbers.slice(2, 4)}`;
  }
};

