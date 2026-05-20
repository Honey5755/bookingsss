import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView, ScrollView, Dimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import theme from '../theme';

type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
  Home: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const { height } = Dimensions.get('window');

const PremiumLoginScreen: React.FC<Props> = ({ navigation }) => {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focused, setFocused] = useState<'email' | 'password' | null>(null);

  const handleLogin = async () => {
    setError(null);
    if (!email.trim()) return setError('Please enter your email');
    if (!password) return setError('Please enter your password');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Please enter a valid email');

    try {
      await login(email, password, false);
      navigation.replace('Home');
    } catch (e: any) {
      setError(e?.message || 'Login failed');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Logo / Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.logo}>🏠</Text>
          <Text style={styles.welcomeTitle}>Welcome back to</Text>
          <Text style={styles.brandName}>Stayfinder</Text>
          <Text style={styles.subtitle}>Discover your next perfect getaway</Text>
        </View>

        {/* Form Section */}
        <View style={styles.formSection}>
          {/* Error Message */}
          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>⚠️ {error}</Text>
            </View>
          )}

          {/* Email Field */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={[styles.inputContainer, focused === 'email' && styles.inputContainerFocused]}>
              <TextInput
                placeholder="name@example.com"
                placeholderTextColor={theme.colors.muted}
                value={email}
                onChangeText={setEmail}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                style={styles.input}
                editable={!isLoading}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password Field */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Password</Text>
              <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                <Text style={styles.forgotLink}>Forgot?</Text>
              </TouchableOpacity>
            </View>
            <View style={[styles.inputContainer, focused === 'password' && styles.inputContainerFocused]}>
              <TextInput
                placeholder="Enter your password"
                placeholderTextColor={theme.colors.muted}
                value={password}
                onChangeText={setPassword}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused(null)}
                secureTextEntry={!showPassword}
                style={styles.input}
                editable={!isLoading}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} disabled={isLoading}>
                <Text style={styles.eyeIcon}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Primary Login Button */}
          <TouchableOpacity
            style={[styles.primaryButton, isLoading && styles.primaryButtonDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
            activeOpacity={0.85}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.primaryButtonText}>Log In</Text>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.divider} />
          </View>

          {/* Google Login Button */}
          <TouchableOpacity style={styles.googleButton} disabled={isLoading} activeOpacity={0.9}>
            <Text style={styles.googleIcon}>🔍</Text>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          {/* Signup Link */}
          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Signup')} disabled={isLoading}>
              <Text style={styles.signupLink}>Sign up</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footerSection}>
          <Text style={styles.footerText}>
            By logging in, you agree to our Terms and Privacy Policy
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
  },

  /* Header Section */
  headerSection: {
    alignItems: 'center',
    marginVertical: theme.spacing.xxl,
    marginBottom: theme.spacing.xxl,
  },
  logo: {
    fontSize: 48,
    marginBottom: theme.spacing.lg,
  },
  welcomeTitle: {
    fontSize: theme.typography.sizes.bodySmall,
    color: theme.colors.textSecondary,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  brandName: {
    fontSize: theme.typography.sizes.h1,
    fontWeight: '700',
    color: theme.colors.text,
    marginVertical: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.typography.sizes.bodySmall,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.md,
    fontWeight: '400',
  },

  /* Form Section */
  formSection: {
    flex: 1,
  },

  /* Error Container */
  errorContainer: {
    backgroundColor: '#FEE2E2',
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.danger,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  errorText: {
    color: '#991B1B',
    fontSize: theme.typography.sizes.bodySmall,
    fontWeight: '500',
  },

  /* Field Group */
  fieldGroup: {
    marginBottom: theme.spacing.xl,
  },
  label: {
    fontSize: theme.typography.sizes.bodySmall,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },

  /* Input Fields */
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    transition: 'all 0.3s ease',
  },
  inputContainerFocused: {
    borderColor: theme.colors.primary,
    backgroundColor: '#FAFAFA',
  },
  input: {
    flex: 1,
    fontSize: theme.typography.sizes.body,
    color: theme.colors.text,
    fontWeight: '400',
  },
  eyeIcon: {
    fontSize: 18,
    marginLeft: theme.spacing.md,
  },

  /* Forgot Password Link */
  forgotLink: {
    fontSize: theme.typography.sizes.bodySmall,
    color: theme.colors.primary,
    fontWeight: '600',
  },

  /* Primary Button */
  primaryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.md + 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: theme.spacing.xl,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: theme.typography.sizes.body,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  /* Divider */
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.xl,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.divider,
  },
  dividerText: {
    marginHorizontal: theme.spacing.lg,
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.bodySmall,
    fontWeight: '500',
  },

  /* Google Button */
  googleButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.xl,
  },
  googleIcon: {
    fontSize: 20,
    marginRight: theme.spacing.md,
  },
  googleButtonText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
  },

  /* Signup Container */
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  signupText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.bodySmall,
    fontWeight: '400',
  },
  signupLink: {
    color: theme.colors.primary,
    fontSize: theme.typography.sizes.bodySmall,
    fontWeight: '700',
  },

  /* Footer Section */
  footerSection: {
    marginTop: theme.spacing.xxl,
    marginBottom: theme.spacing.lg,
  },
  footerText: {
    textAlign: 'center',
    fontSize: theme.typography.sizes.caption,
    color: theme.colors.textSecondary,
    fontWeight: '400',
    lineHeight: 18,
  },
});

export default PremiumLoginScreen;
