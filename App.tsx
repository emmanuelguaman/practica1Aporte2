import React from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi agenda</Text>

      <Text style={styles.name}>
        Nombre: Juan Pérez
      </Text>

      <Button
        title="Clases"
        onPress={() => Alert.alert('Clases', 'Hoy tienes Matemáticas y Ciencias.')}
      />

      <Button
        title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Recuerda realizar tus tareas escolares.')}
      />

      <Button
        title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'No olvides estudiar para tu evaluación.')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 20,
    backgroundColor: '#E8F8F5',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#117864',
  },
  name: {
    fontSize: 20,
    marginBottom: 10,
  },
});