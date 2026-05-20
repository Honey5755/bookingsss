import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Link, router } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';

const BRAND_COLOR = '#FF385C';
const TEXT_PRIMARY = '#222222';
const TEXT_SECONDARY = '#717171';
const BORDER_COLOR = '#E8E8E8';
const BACKGROUND = '#FFFFFF';
const SURFACE = '#F7F7F7';

export default function SignupScreen() {
  const { signup, isLoading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSignup = async () => {
    setError('');
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    try {
      await signup(email, password, name);
      router.replace('/(app)');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: BACKGROUND }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header with Back Button */}
        <View style={styles.headerWithBack}>
          <Link href="/(auth)/login" asChild>
            <TouchableOpacity>
              <Text style={[styles.backButton, { color: BRAND_COLOR }]}>← Back</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>🏠</Text>
          <Text style={[styles.title, { color: TEXT_PRIMARY }]}>Join Stayfinder</Text>
          <Text style={[styles.subtitle, { color: TEXT_SECONDARY }]}>Create your account</Text>
        </View>

        {/* Error Message */}
        {error ? (
          <View style={[styles.errorContainer, { backgroundColor: '#FFE5E5', borderColor: BRAND_COLOR }]}>
            <Text style={[styles.errorText, { color: BRAND_COLOR }]}>⚠️ {error}</Text>
          </View>
        ) : null}

        {/* Form */}
        <View style={styles.form}>
          {/* Name Input */}
          <View
            style={[
              styles.inputContainer,
              {
                borderColor: focusedField === 'name' ? BRAND_COLOR : BORDER_COLOR,
                backgroundColor: focusedField === 'name' ? '#FFFBFB' : SURFACE,
              },
            ]}
          >
            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput
              style={[styles.input, { color: TEXT_PRIMARY }]}
              placeholder="John Doe"
              placeholderTextColor={TEXT_SECONDARY}
              value={name}
              onChangeText={setName}
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField(null)}
              editable={!isLoading}
            />
          </View>

          {/* Email Input */}
          <View
            style={[
              styles.inputContainer,
              {
                borderColor: focusedField === 'email' ? BRAND_COLOR : BORDER_COLOR,
                backgroundColor: focusedField === 'email' ? '#FFFBFB' : SURFACE,
              },
            ]}
          >
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={[styles.input, { color: TEXT_PRIMARY }]}
              placeholder="your@email.com"
              placeholderTextColor={TEXT_SECONDARY}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              editable={!isLoading}
            />
          </View>

          {/* Password Input */}
          <View
            style={[
              styles.inputContainer,
              {
                borderColor: focusedField === 'password' ? BRAND_COLOR : BORDER_COLOR,
                backgroundColor: focusedField === 'password' ? '#FFFBFB' : SURFACE,
              },
            ]}
          >
            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.passwordInputWrapper}>
              <TextInput
                style={[styles.input, { color: TEXT_PRIMARY, flex: 1 }]}
                placeholder="••••••••"
                placeholderTextColor={TEXT_SECONDARY}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                editable={!isLoading}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} disabled={isLoading}>
                <Text style={styles.toggleText}>{showPassword ? '👁' : '👁‍🗨'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Confirm Password Input */}
          <View
            style={[
              styles.inputContainer,
              {
                borderColor: focusedField === 'confirmPassword' ? BRAND_COLOR : BORDER_COLOR,
                backgroundColor: focusedField === 'confirmPassword' ? '#FFFBFB' : SURFACE,
              },
            ]}
          >
            <Text style={styles.inputLabel}>Confirm Password</Text>
            <View style={styles.passwordInputWrapper}>
              <TextInput
                style={[styles.input, { color: TEXT_PRIMARY, flex: 1 }]}
                placeholder="••••••••"
                placeholderTextColor={TEXT_SECONDARY}
                secureTextEntry={!showConfirmPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                onFocus={() => setFocusedField('confirmPassword')}
                onBlur={() => setFocusedField(null)}
                editable={!isLoading}
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} disabled={isLoading}>
                <Text style={styles.toggleText}>{showConfirmPassword ? '👁' : '👁‍🗨'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Password Strength Hint */}
          <Text style={[styles.hint, { color: TEXT_SECONDARY }]}>🔒 Use at least 8 characters with mix of uppercase, lowercase & numbers</Text>

          {/* Signup Button */}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: BRAND_COLOR, opacity: isLoading ? 0.7 : 1 }]}
            onPress={handleSignup}
            disabled={isLoading}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>{isLoading ? 'Creating account...' : 'Create Account'}</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={[styles.divider, { backgroundColor: BORDER_COLOR }]} />
            <Text style={[styles.dividerText, { color: TEXT_SECONDARY }]}>or</Text>
            <View style={[styles.divider, { backgroundColor: BORDER_COLOR }]} />
          </View>

          {/* Google Button */}
          <TouchableOpacity style={[styles.googleButton, { borderColor: BORDER_COLOR }]} disabled={isLoading}>
            <Text style={styles.googleIcon}>🔍</Text>
            <Text style={[styles.googleText, { color: TEXT_PRIMARY }]}>Continue with Google</Text>
          </TouchableOpacity>

          {/* Login Link */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: TEXT_SECONDARY }]}>Already have an account? </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity disabled={isLoading}>
                <Text style={[styles.loginLink, { color: BRAND_COLOR }]}>Log in</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* Terms Footer */}
        <Text style={[styles.terms, { color: TEXT_SECONDARY }]}>
          By signing up, you agree to Stayfinder's Terms & Conditions
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingVertical: 20, minHeight: '100%' },
  headerWithBack: { marginBottom: 12 },
  backButton: { fontSize: 16, fontWeight: '600' },
  header: { marginBottom: 24, alignItems: 'center' },
  logo: { fontSize: 48, marginBottom: 8 },
  title: { fontSize: 26, fontWeight: '700', textAlign: 'center', marginBottom: 6 },
  subtitle: { fontSize: 14, textAlign: 'center' },
  errorContainer: { borderRadius: 12, borderWidth: 1, padding: 12, marginBottom: 20 },
  errorText: { fontSize: 14, fontWeight: '500' },
  form: { marginBottom: 24 },
  inputContainer: { borderRadius: 16, borderWidth: 1.5, marginBottom: 12, padding: 16 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 },
  input: { fontSize: 16, fontWeight: '400', minHeight: 40 },
  passwordInputWrapper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  toggleText: { fontSize: 16 },
  hint: { fontSize: 12, marginBottom: 16, marginTop: 4 },
  button: { borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 8, elevation: 3 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '700' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 20, gap: 12 },
  divider: { flex: 1, height: 1 },
  dividerText: { fontSize: 14, fontWeight: '500' },
  googleButton: { borderRadius: 12, borderWidth: 1.5, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  googleIcon: { fontSize: 18 },
  googleText: { fontSize: 14, fontWeight: '600' },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  footerText: { fontSize: 14 },
  loginLink: { fontSize: 14, fontWeight: '700' },
  terms: { fontSize: 12, textAlign: 'center', marginTop: 20 },
});
