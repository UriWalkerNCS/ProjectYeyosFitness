import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, View } from 'react-native';
import { supabase } from '../lib/supabaseClient';

interface Props {
  onSwitchToLogin: () => void;
}

const RegisterForm: React.FC<Props> = ({ onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [pressed, setPressed] = useState(false);

  const handleRegister = async () => {
    setError(null);
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
      },
    });
    if (error) {
      setError(error.message);
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro de usuario</Text>
      <TextInput
        placeholder="Nombre"
        value={name}
        onChangeText={setName}
        style={styles.input}
        placeholderTextColor="#888"
      />
      <TextInput
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholderTextColor="#888"
      />
      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
        placeholderTextColor="#888"
      />
      <TextInput
        placeholder="Confirmar contraseña"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        style={styles.input}
        secureTextEntry
        placeholderTextColor="#888"
      />
      {error && <Text style={styles.error}>{error}</Text>}
      {loading ? (
        <ActivityIndicator style={{ marginBottom: 10 }} />
      ) : (
        <View style={styles.buttonWrapper}>
          <Text
            style={[styles.button, pressed && styles.buttonPressed]}
            onPress={handleRegister}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
          >
            REGISTRARSE
          </Text>
        </View>
      )}
      <View style={styles.linkContainer}>
        <Text style={styles.linkText} onPress={onSwitchToLogin}>
          <Text style={styles.linkWhite}>¿Ya tienes cuenta?</Text> <Text style={styles.link}>Inicia sesión</Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  title: {
    fontSize: 38,
    fontStyle: 'italic',
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'center',
    color: '#FDB7EA',
    letterSpacing: 2,
    textShadowColor: '#09122C',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 12,
    elevation: 4,
  },
  input: {
    borderWidth: 2,
    borderColor: '#FDB7EA',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.92)',
    fontSize: 17,
    color: '#09122C',
    shadowColor: '#FF2DF1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  error: {
    color: '#A5158C',
    marginBottom: 12,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonWrapper: {
    marginTop: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#FDB7EA',
    color: '#09122C',
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 16,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    shadowColor: '#09122C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
    letterSpacing: 1.2,
  },
  buttonPressed: {
    backgroundColor: '#FF2DF1',
    color: '#09122C',
  },
  linkContainer: {
    marginTop: 22,
    alignItems: 'center',
  },
  linkText: {
    fontSize: 16,
    fontWeight: 'bold',
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkWhite: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  link: {
    color: '#FDB7EA',
    textDecorationLine: 'underline',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default RegisterForm;