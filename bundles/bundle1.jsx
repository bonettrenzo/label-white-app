import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 Bundle de Prueba</Text>
      <Text style={styles.subtitle}>
        Esto viene desde un bundle dinámico
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a',
  },
  title: {
    fontSize: 24,
    color: '#38bdf8',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#e2e8f0',
    marginTop: 10,
  },
});

export default App;