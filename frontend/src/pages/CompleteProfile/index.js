import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import CompleteProfileView from '../../views/CompleteProfile';
import { maskDate, maskTime } from '../../utils';

const CompleteProfileScreen = () => {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthCity, setBirthCity] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDateChange = (text) => {
    const masked = maskDate(text);
    setBirthDate(masked);
  };

  const handleTimeChange = (text) => {
    const masked = maskTime(text);
    setBirthTime(masked);
  };

  const handleContinue = async () => {
    // Validação básica
    if (!birthDate || !birthTime || !birthCity) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);
    // Aqui você pode adicionar a lógica para salvar os dados
    // Por enquanto, apenas simula um delay
    setTimeout(() => {
      setLoading(false);
      alert('Perfil atualizado com sucesso!');
    }, 1000);
  };

  return (
    <CompleteProfileView
      birthDate={birthDate}
      birthTime={birthTime}
      birthCity={birthCity}
      onBirthDateChange={handleDateChange}
      onBirthTimeChange={handleTimeChange}
      onBirthCityChange={setBirthCity}
      onContinue={handleContinue}
      loading={loading}
    />
  );
};

export default CompleteProfileScreen;

