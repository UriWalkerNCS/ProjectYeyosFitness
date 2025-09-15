import React, { useState } from 'react';
import { View, ImageBackground, StyleSheet } from 'react-native';
import LoginForm from '../components/login-form';
import RegisterForm from '../components/register-form';

export default function HomeScreen() {
  const [showRegister, setShowRegister] = useState(false);

  return (
    <ImageBackground
      source={require('../assets/images/fondoInicioS.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        {showRegister ? (
          <RegisterForm onSwitchToLogin={() => setShowRegister(false)} />
        ) : (
          <LoginForm onSwitchToRegister={() => setShowRegister(true)} />
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: 'rgba(9,18,44,0.85)', // azul oscuro semitransparente
    borderRadius: 24,
    padding: 28,
    borderWidth: 2,
    borderColor: '#A5158C', // fucsia
    shadowColor: '#FF2DF1', // rosa claro para efecto 3D
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
    // Gradiente sutil en el fondo (solo para web, RN no soporta nativo, pero se puede simular con overlay extra)
  },
});
