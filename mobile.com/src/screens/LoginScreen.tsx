import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ActivityIndicator, Switch } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import theme from '../theme';
import ThemedButton from '../components/ThemedButton';

type RootStackParamList = {
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}> 
      <Text style={[styles.title, { color: theme.colors.text }]}>Welcome back</Text>
      <Text style={[styles.subtitle, { color: theme.colors.muted }]}>Sign in to continue</Text>

      {error ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{error}</Text> : null}

      <TextInput
        placeholder="Email"
        placeholderTextColor={theme.colors.muted}
        value={email}
        onChangeText={setEmail}
        style={[styles.input, { borderColor: theme.colors.border }]}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Password"
        placeholderTextColor={theme.colors.muted}
        value={password}
        onChangeText={setPassword}
        style={[styles.input, { borderColor: theme.colors.border }]}
        secureTextEntry
      />

      <View style={styles.rowBetween}>
        <View style={styles.rowCenter}>
          <Switch value={remember} onValueChange={setRemember} />
          <Text style={[styles.rememberText, { color: theme.colors.text }]}> Remember me</Text>
        </View>

        <Text style={[styles.link, { color: theme.colors.primary }]} onPress={() => navigation.navigate('ForgotPassword')}>
          Forgot?
        </Text>
      </View>

      <ThemedButton title={isLoading ? 'Signing in...' : 'Sign In'} onPress={handleSubmit} />

      <View style={styles.rowCenter}>
        <Text style={{ color: theme.colors.muted }}>Don't have an account?</Text>
        <Text style={[styles.link, { color: theme.colors.accent }]} onPress={() => navigation.navigate('Signup')}>
          {' '}Sign up
        </Text>
      </View>
    </View>
  );
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <View style={styles.rowBetween}>
        <View style={styles.rowCenter}>
          <Switch value={remember} onValueChange={setRemember} />
          <Text style={styles.rememberText}> Remember me</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.link}>Forgot?</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={isLoading}>
        {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign In</Text>}
      </TouchableOpacity>

      <View style={styles.rowCenter}>
        <Text>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.link}> Sign up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 6 },
  subtitle: { color: '#666', marginBottom: 18 },
  input: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, padding: 12, marginBottom: 12 },
  button: { backgroundColor: '#ff3960', padding: 14, borderRadius: 8, alignItems: 'center', marginVertical: 12 },
  buttonText: { color: '#fff', fontWeight: '700' },
  link: { color: '#ff3960', fontWeight: '600' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  rememberText: { marginLeft: 8 },
  errorText: { color: '#cc0000', marginBottom: 8 },
});

export default LoginScreen;
