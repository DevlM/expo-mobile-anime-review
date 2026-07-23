import { useRouter } from 'expo-router';
import { Text, View, StyleSheet, TextInput, Button } from 'react-native';
import { z } from 'zod';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { AppLogin } from '@/stores/authStore';

const loginSchema = z.object({
  email: z.email("Format de l'email invalide"),
  password: z
    .string()
    .min(6, 'Le mot de passe doit faire au moins 6 caractères'),
});
type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const router = useRouter();

    const {
      control,
      handleSubmit,
      formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
      resolver: zodResolver(loginSchema),
      defaultValues: {
        email: '',
        password: '',
      },
    });

      const onSubmit = async (data: LoginFormData) => {
        // Simulez ici votre appel d'API
        console.log('Données validées :', data);
        AppLogin({
          id: '1',
          username: 'JohnDoe',
            email: data.email,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
        router.replace('/(tabs)');
      };
      
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connexion</Text>
      <View style={{ height: 20 }} />
      <View style={styles.loginContainer}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Adresse Email</Text>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholder="exemple@email.com"
                autoCapitalize="none"
                keyboardType="email-address"
              />
            )}
          />
          {errors.email && (
            <Text style={styles.errorText}>{errors.email.message}</Text>
          )}
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Mot de passe</Text>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                placeholder="••••••••"
                secureTextEntry
              />
            )}
          />
          {errors.password && (
            <Text style={styles.errorText}>{errors.password.message}</Text>
          )}
        </View>
        <View style={styles.buttonContainer}>
          <Button
            title={isSubmitting ? 'Connexion en cours...' : 'Se connecter'}
            onPress={handleSubmit(onSubmit)}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  loginContainer: {
    width: '80%',
    padding: 20,
    borderRadius: 20,
    backgroundColor: '#a0c6ff',
  },
  inputContainer: { marginBottom: 20 },
  label: { fontSize: 16, marginBottom: 5, color: '#333' },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 0,
    marginBottom: 10,
    backgroundColor: 'white',
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  inputError: { borderColor: '#ff4d4d' },
  errorText: { color: '#ff4d4d', fontSize: 14, marginTop: 5 },
  buttonContainer: { marginTop: 10 },
});
