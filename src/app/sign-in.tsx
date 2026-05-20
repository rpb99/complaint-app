import TextField from '@/components/atoms/text-field';
import { TextChangeParams } from '@/domains/input.types';
import { Button } from '@react-navigation/elements';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const initialForm = {
  email: '',
  password: '',
};

const LoginScreen = () => {
  const [form, setForm] = useState(initialForm);

  const router = useRouter();
  const handleLogin = () => {
    router.replace('/(app)');
  };

  const handleChange = ({ name, value }: TextChangeParams) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.welcomeText}>Welcome to Complaint</Text>
      <TextField
        label="Email"
        name="email"
        value={form.email}
        onChange={handleChange}
      />
      <TextField
        label="Password"
        name="password"
        value={form.password}
        onChange={handleChange}
        secureTextEntry
      />
      <Button onPress={handleLogin}>Login</Button>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 20,
    justifyContent: 'center',
  },
  welcomeText: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00a6f4',
  },
});
