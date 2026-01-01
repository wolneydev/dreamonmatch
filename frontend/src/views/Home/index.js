import React from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';

const HomeView = ({ data, onRefresh, refreshing = false }) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>Bem-vindo ao DreamOnMatch!</Text>
        <Text style={styles.subtitle}>Sua aplicação está funcionando</Text>
      </View>

      {data && (
        <View style={styles.dataContainer}>
          <Text style={styles.dataTitle}>Dados da API:</Text>
          <Text style={styles.dataText}>
            {data.message || 'Dados carregados com sucesso'}
          </Text>
          {data.data && (
            <View style={styles.dataBox}>
              <Text style={styles.dataLabel}>Versão:</Text>
              <Text style={styles.dataValue}>{data.data.version}</Text>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  dataContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  dataTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  dataText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  dataBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  dataLabel: {
    fontSize: 14,
    color: '#999',
  },
  dataValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6200ee',
  },
});

export default HomeView;

