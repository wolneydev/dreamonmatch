import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../styles/global';

// Componente de gradiente compatível com web e mobile
const GradientView = ({ children, colors, style }) => {
  // Tentar usar LinearGradient se disponível (funciona em web e mobile)
  let LinearGradientComponent;
  try {
    const { LinearGradient } = require('expo-linear-gradient');
    LinearGradientComponent = LinearGradient;
  } catch (e) {
    // Se não estiver disponível, usar View com backgroundColor
    LinearGradientComponent = ({ children: innerChildren, style: innerStyle }) => (
      <View style={[innerStyle, { backgroundColor: colors[colors.length - 1] }]}>
        {innerChildren}
      </View>
    );
  }
  
  return (
    <LinearGradientComponent colors={colors} style={style}>
      {children}
    </LinearGradientComponent>
  );
};

const CompleteProfileView = ({
  birthDate,
  birthTime,
  birthCity,
  onBirthDateChange,
  onBirthTimeChange,
  onBirthCityChange,
  onContinue,
  loading = false,
}) => {
  return (
    <GradientView
      colors={['#000000', '#9D00FF']}
      style={globalStyles.gradientContainer}
    >
      <View style={styles.container}>
        <Text style={globalStyles.title}>Olá, Maria!</Text>
        <Text style={globalStyles.subtitle}>Complete seu perfil para continuar.</Text>

        <View style={globalStyles.inputContainer}>
          <Text style={globalStyles.inputLabel}>Data de Nascimento</Text>
          <View style={globalStyles.inputField}>
            <Ionicons 
              name="calendar-outline" 
              size={24} 
              color="#FFFFFF" 
              style={globalStyles.inputIcon}
            />
            <TextInput
              style={globalStyles.inputText}
              placeholder="DD/MM/AAAA"
              placeholderTextColor={globalStyles.colors.placeholder}
              value={birthDate}
              onChangeText={onBirthDateChange}
              keyboardType="numeric"
              maxLength={10}
            />
          </View>
        </View>

        <View style={globalStyles.inputContainer}>
          <Text style={globalStyles.inputLabel}>Hora de Nascimento</Text>
          <View style={globalStyles.inputField}>
            <Ionicons 
              name="time-outline" 
              size={24} 
              color="#FFFFFF" 
              style={globalStyles.inputIcon}
            />
            <TextInput
              style={globalStyles.inputText}
              placeholder="HH:MM"
              placeholderTextColor={globalStyles.colors.placeholder}
              value={birthTime}
              onChangeText={onBirthTimeChange}
              keyboardType="numeric"
              maxLength={5}
            />
          </View>
        </View>

        <View style={globalStyles.inputContainer}>
          <Text style={globalStyles.inputLabel}>Cidade de Nascimento</Text>
          <View style={globalStyles.inputField}>
            <Ionicons 
              name="location-outline" 
              size={24} 
              color="#FFFFFF" 
              style={globalStyles.inputIcon}
            />
            <TextInput
              style={globalStyles.inputText}
              placeholder="Ex: São Paulo, SP"
              placeholderTextColor={globalStyles.colors.placeholder}
              value={birthCity}
              onChangeText={onBirthCityChange}
            />
          </View>
        </View>

        <TouchableOpacity
          style={globalStyles.button}
          onPress={onContinue}
          disabled={loading}
        >
          <Text style={globalStyles.buttonText}>
            {loading ? 'Processando...' : 'Continuar'}
          </Text>
        </TouchableOpacity>
      </View>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-start',
    paddingTop: 60,
  },
});

export default CompleteProfileView;

