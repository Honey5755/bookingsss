import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import theme from '../theme';
import ThemedButton from '../components/ThemedButton';
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Create account</Text>
      <Text style={[styles.subtitle, { color: theme.colors.muted }]}>Join and start booking</Text>

      {error ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{error}</Text> : null}

      <TextInput placeholder="Full name" placeholderTextColor={theme.colors.muted} value={name} onChangeText={setName} style={[styles.input, { borderColor: theme.colors.border }]} />
      <TextInput placeholder="Email" placeholderTextColor={theme.colors.muted} value={email} onChangeText={setEmail} style={[styles.input, { borderColor: theme.colors.border }]} autoCapitalize="none" keyboardType="email-address" />
      <TextInput placeholder="Password" placeholderTextColor={theme.colors.muted} value={password} onChangeText={setPassword} style={[styles.input, { borderColor: theme.colors.border }]} secureTextEntry />
      <TextInput placeholder="Confirm password" placeholderTextColor={theme.colors.muted} value={confirm} onChangeText={setConfirm} style={[styles.input, { borderColor: theme.colors.border }]} secureTextEntry />

      <ThemedButton title={isLoading ? 'Creating...' : 'Create Account'} onPress={handleSubmit} />

      <View style={styles.rowCenter}>
        <Text style={{ color: theme.colors.muted }}>Already have an account?</Text>
        <Text style={[styles.link, { color: theme.colors.accent }]} onPress={() => navigation.navigate('Login')}>
          {' '}Sign in
        </Text>
      </View>
    </View>
  );
    if (password !== confirm) return setError('Passwords do not match');

    try {
      await signup(email, password, name);
      navigation.replace('Home');
    } catch (e: any) {
      setError(e?.message || 'Signup failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create account</Text>
      <Text style={styles.subtitle}>Join and start booking</Text>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TextInput placeholder="Full name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" keyboardType="email-address" />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
      <TextInput placeholder="Confirm password" value={confirm} onChangeText={setConfirm} style={styles.input} secureTextEntry />

      <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={isLoading}>
        {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Create Account</Text>}
      </TouchableOpacity>

      <View style={styles.rowCenter}>
        <Text>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}> Sign in</Text>
        </TouchableOpacity>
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
});

export default SignupScreen;
