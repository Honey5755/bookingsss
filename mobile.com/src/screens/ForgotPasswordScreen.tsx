import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import theme from '../theme';
import ThemedButton from '../components/ThemedButton';

type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
  Home: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const { resetPassword, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSend = async () => {
    setError(null);
    setMessage(null);
    if (!email) return setError('Please enter email');

    try {
      await resetPassword(email);
      setMessage('If this email exists, we sent a reset link. Check your inbox.');
    } catch (e: any) {
      setError(e?.message || 'Failed to send reset');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Forgot password</Text>
      <Text style={[styles.subtitle, { color: theme.colors.muted }]}>Enter your email to reset password</Text>

      {error ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{error}</Text> : null}
      {message ? <Text style={[styles.successText, { color: theme.colors.success }]}>{message}</Text> : null}

      <TextInput placeholder="Email" placeholderTextColor={theme.colors.muted} value={email} onChangeText={setEmail} style={[styles.input, { borderColor: theme.colors.border }]} autoCapitalize="none" keyboardType="email-address" />

      <ThemedButton title={isLoading ? 'Sending...' : 'Send reset'} onPress={handleSend} />

      <View style={styles.rowCenter}>
        <Text style={{ color: theme.colors.muted }} onPress={() => navigation.navigate('Login')}>
          Back to login
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 6 },
  subtitle: { color: '#666', marginBottom: 18 },
  input: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, padding: 12, marginBottom: 12 },
  button: { backgroundColor: '#ff3960', padding: 14, borderRadius: 8, alignItems: 'center', marginVertical: 12 },
  buttonText: { color: '#fff', fontWeight: '700' },
  link: { color: '#ff3960', fontWeight: '600' },
  rowCenter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  errorText: { color: '#cc0000', marginBottom: 8 },
  successText: { color: '#2d8a2d', marginBottom: 8 },
});

export default ForgotPasswordScreen;
