import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import CompleteProfileView from '../../views/CompleteProfile';

const CompleteProfileScreen = () => {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthCity, setBirthCity] = useState('');
  const [loading, setLoading] = useState(false);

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
      onBirthDateChange={setBirthDate}
      onBirthTimeChange={setBirthTime}
      onBirthCityChange={setBirthCity}
      onContinue={handleContinue}
      loading={loading}
    />
  );
};

export default CompleteProfileScreen;

