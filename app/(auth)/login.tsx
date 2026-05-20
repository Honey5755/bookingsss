import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';

const BRAND_COLOR = '#FF385C';
const BRAND_SOFT = '#FFF1F3';
const TEXT_PRIMARY = '#1A1A1A';
const TEXT_SECONDARY = '#717171';
const TEXT_MUTED = '#9CA3AF';
const BORDER_COLOR = '#EBEBEB';
const SURFACE = '#F7F7F7';

export default function LoginScreen() {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleLogin = async () => {
    setError('');
    // Prototype: no credentials required — any tap signs in.
    try {
      await login(email || 'guest@stayfinder.com', password || 'password', false);
      router.replace('/(app)');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  const renderField = (
    field: 'email' | 'password',
    label: string,
    icon: keyof typeof Ionicons.glyphMap,
    props: React.ComponentProps<typeof TextInput>
  ) => {
    const focused = focusedField === field;
    return (
      <View style={styles.fieldBlock}>
        <Text style={styles.inputLabel}>{label}</Text>
        <View style={[styles.inputRow, focused && styles.inputRowFocused]}>
          <Ionicons name={icon} size={20} color={focused ? BRAND_COLOR : TEXT_MUTED} />
          <TextInput
            style={styles.input}
            placeholderTextColor={TEXT_MUTED}
            onFocus={() => setFocusedField(field)}
            onBlur={() => setFocusedField(null)}
            editable={!isLoading}
            {...props}
          />
          {field === 'password' && (
            <TouchableOpacity onPress={() => setShowPassword((s) => !s)} disabled={isLoading} hitSlop={8}>
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={20}
                color={TEXT_MUTED}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Brand */}
          <View style={styles.header}>
            <View style={styles.logoBadge}>
              <Ionicons name="home" size={30} color={BRAND_COLOR} />
            </View>
            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Sign in to continue to Stayfinder</Text>
          </View>

          {/* Error */}
          {error ? (
            <View style={styles.errorContainer}>
              <Ionicons name="alert-circle" size={18} color={BRAND_COLOR} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* Form */}
          <View style={styles.form}>
            {renderField('email', 'Email', 'mail-outline', {
              placeholder: 'your@email.com',
              keyboardType: 'email-address',
              autoCapitalize: 'none',
              autoComplete: 'email',
              value: email,
              onChangeText: setEmail,
            })}

            <View style={styles.passwordLabelRow}>
              <Text style={styles.inputLabel}>Password</Text>
              <Link href="/(auth)/forgot-password" asChild>
                <TouchableOpacity disabled={isLoading} hitSlop={8}>
                  <Text style={styles.forgotLink}>Forgot password?</Text>
                </TouchableOpacity>
              </Link>
            </View>
            <View style={[styles.inputRow, focusedField === 'password' && styles.inputRowFocused]}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={focusedField === 'password' ? BRAND_COLOR : TEXT_MUTED}
              />
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor={TEXT_MUTED}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                editable={!isLoading}
              />
              <TouchableOpacity onPress={() => setShowPassword((s) => !s)} disabled={isLoading} hitSlop={8}>
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={TEXT_MUTED}
                />
              </TouchableOpacity>
            </View>

            {/* Primary */}
            <TouchableOpacity
              style={[styles.button, isLoading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.9}
            >
              <Text style={styles.buttonText}>{isLoading ? 'Signing in…' : 'Log In'}</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.divider} />
            </View>

            {/* Google */}
            <TouchableOpacity
              style={styles.googleButton}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.85}
            >
              <Ionicons name="logo-google" size={18} color="#4285F4" />
              <Text style={styles.googleText}>Continue with Google</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Link href="/(auth)/signup" asChild>
              <TouchableOpacity disabled={isLoading} hitSlop={8}>
                <Text style={styles.signupLink}>Sign up</Text>
              </TouchableOpacity>
            </Link>
          </View>

          <Text style={styles.terms}>
            By logging in, you agree to Stayfinder's Terms & Conditions
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 32, paddingBottom: 24 },

  header: { alignItems: 'center', marginBottom: 32 },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: BRAND_SOFT,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: { fontSize: 28, fontWeight: '800', color: TEXT_PRIMARY, letterSpacing: -0.5 },
  subtitle: { fontSize: 15, color: TEXT_SECONDARY, marginTop: 6 },

  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: BRAND_SOFT,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  errorText: { flex: 1, fontSize: 13.5, fontWeight: '500', color: BRAND_COLOR },

  form: { gap: 16 },
  fieldBlock: { gap: 8 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: TEXT_PRIMARY },
  passwordLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  forgotLink: { fontSize: 13.5, fontWeight: '600', color: BRAND_COLOR },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 56,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BORDER_COLOR,
    backgroundColor: SURFACE,
  },
  inputRowFocused: { borderColor: BRAND_COLOR, backgroundColor: '#FFFFFF' },
  input: { flex: 1, fontSize: 16, color: TEXT_PRIMARY, padding: 0 },

  button: {
    height: 56,
    borderRadius: 14,
    backgroundColor: BRAND_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: BRAND_COLOR,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },

  dividerContainer: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 4 },
  divider: { flex: 1, height: 1, backgroundColor: BORDER_COLOR },
  dividerText: { fontSize: 13, fontWeight: '500', color: TEXT_MUTED },

  googleButton: {
    height: 56,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BORDER_COLOR,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
  },
  googleText: { fontSize: 15, fontWeight: '600', color: TEXT_PRIMARY },

  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 28 },
  footerText: { fontSize: 14, color: TEXT_SECONDARY },
  signupLink: { fontSize: 14, fontWeight: '700', color: BRAND_COLOR },

  terms: { fontSize: 12, color: TEXT_MUTED, textAlign: 'center', marginTop: 'auto', paddingTop: 24 },
});
