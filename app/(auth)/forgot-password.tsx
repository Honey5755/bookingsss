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
const SUCCESS_COLOR = '#1EA76D';

export default function ForgotPasswordScreen() {
  const { resetPassword, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleResetPassword = async () => {
    setError('');
    // Prototype: no validation — always proceed to the success state.
    try {
      await resetPassword(email || 'guest@stayfinder.com');
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send reset email');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: BACKGROUND }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {!submitted ? (
          <>
            {/* Header with Back Button */}
            <View style={styles.headerWithBack}>
              <Link href="/(auth)/login" asChild>
                <TouchableOpacity>
                  <Text style={[styles.backButton, { color: BRAND_COLOR }]}>← Back to Login</Text>
                </TouchableOpacity>
              </Link>
            </View>

            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.logo}>🔐</Text>
              <Text style={[styles.title, { color: TEXT_PRIMARY }]}>Reset your password</Text>
              <Text style={[styles.subtitle, { color: TEXT_SECONDARY }]}>
                Enter your email to receive a password reset link
              </Text>
            </View>

            {/* Error Message */}
            {error ? (
              <View style={[styles.errorContainer, { backgroundColor: '#FFE5E5', borderColor: BRAND_COLOR }]}>
                <Text style={[styles.errorText, { color: BRAND_COLOR }]}>⚠️ {error}</Text>
              </View>
            ) : null}

            {/* Form */}
            <View style={styles.form}>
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
                <Text style={styles.inputLabel}>Email Address</Text>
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

              {/* Helper Text */}
              <Text style={[styles.helper, { color: TEXT_SECONDARY }]}>
                We'll send you a password reset link to your email address.
              </Text>

              {/* Send Reset Link Button */}
              <TouchableOpacity
                style={[styles.button, { backgroundColor: BRAND_COLOR, opacity: isLoading ? 0.7 : 1 }]}
                onPress={handleResetPassword}
                disabled={isLoading}
                activeOpacity={0.85}
              >
                <Text style={styles.buttonText}>{isLoading ? 'Sending...' : 'Send Reset Link'}</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            {/* Success State */}
            <View style={styles.successContainer}>
              <Text style={styles.successEmoji}>✅</Text>
              <Text style={[styles.successTitle, { color: TEXT_PRIMARY }]}>Check your email</Text>
              <Text style={[styles.successMessage, { color: TEXT_SECONDARY }]}>
                We've sent a password reset link to:
              </Text>
              <Text style={[styles.emailDisplay, { color: BRAND_COLOR }]}>{email}</Text>

              <View style={styles.instructionBox}>
                <Text style={[styles.instructionText, { color: TEXT_SECONDARY }]}>
                  📧 Click the link in the email to reset your password. If you don't see it, check your spam folder.
                </Text>
              </View>

              {/* Support Email */}
              <Text style={[styles.supportText, { color: TEXT_SECONDARY }]}>
                Didn't receive it? Contact support@stayfinder.com
              </Text>

              {/* Back to Login Button */}
              <TouchableOpacity
                style={[styles.backButton, { borderColor: BORDER_COLOR, marginTop: 32 }]}
                onPress={() => router.replace('/(auth)/login')}
                activeOpacity={0.85}
              >
                <Text style={[styles.backButtonText, { color: BRAND_COLOR }]}>Back to Login</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingVertical: 40, minHeight: '100%' },
  headerWithBack: { marginBottom: 20 },
  backButton: { fontSize: 16, fontWeight: '600', paddingVertical: 8 },
  header: { marginBottom: 32, alignItems: 'center' },
  logo: { fontSize: 56, marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 14, textAlign: 'center', lineHeight: 20 },
  errorContainer: { borderRadius: 12, borderWidth: 1, padding: 12, marginBottom: 20 },
  errorText: { fontSize: 14, fontWeight: '500' },
  form: { marginBottom: 32 },
  inputContainer: { borderRadius: 16, borderWidth: 1.5, marginBottom: 16, padding: 16 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 },
  input: { fontSize: 16, fontWeight: '400', minHeight: 40 },
  helper: { fontSize: 13, marginBottom: 24, lineHeight: 18 },
  button: { borderRadius: 12, paddingVertical: 16, alignItems: 'center', elevation: 3 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '700' },
  successContainer: { alignItems: 'center', marginTop: 40 },
  successEmoji: { fontSize: 64, marginBottom: 16 },
  successTitle: { fontSize: 26, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  successMessage: { fontSize: 14, textAlign: 'center', marginBottom: 12 },
  emailDisplay: { fontSize: 15, fontWeight: '600', marginBottom: 24 },
  instructionBox: { backgroundColor: '#F0F9FF', borderRadius: 12, padding: 16, marginBottom: 20, borderLeftWidth: 4, borderLeftColor: '#FF385C' },
  instructionText: { fontSize: 13, lineHeight: 18, textAlign: 'left' },
  supportText: { fontSize: 12, textAlign: 'center', marginBottom: 24 },
  backButtonText: { fontSize: 16, fontWeight: '700', textAlign: 'center' },
});
