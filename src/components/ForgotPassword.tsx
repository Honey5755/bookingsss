import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './ForgotPassword.module.css';

type Step = 'email' | 'sent' | 'reset';

interface ForgotPasswordErrors {
  email?: string;
  general?: string;
}

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const { resetPassword, isLoading } = useAuth();

  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<ForgotPasswordErrors>({});
  const [showPassword, setShowPassword] = useState(false);

  // Step 1: Email validation
  const validateEmail = (): boolean => {
    const newErrors: ForgotPasswordErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Step 1: Submit email
  const handleEmailSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateEmail()) {
      return;
    }

    try {
      await resetPassword(email);
      setStep('sent');
    } catch (error) {
      setErrors({
        general: error instanceof Error ? error.message : 'Failed to send reset email',
      });
    }
  };

  // Step 2: Continue to reset
  const handleContinueToReset = () => {
    setStep('reset');
  };

  // Step 3: Submit new password
  const handlePasswordReset = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate
    const resetErrors: ForgotPasswordErrors = {};

    if (!resetCode.trim()) {
      resetErrors.general = 'Please enter the reset code from your email';
    }

    if (!newPassword) {
      resetErrors.general = 'Password is required';
    } else if (newPassword.length < 8) {
      resetErrors.general = 'Password must be at least 8 characters';
    }

    if (newPassword !== confirmPassword) {
      resetErrors.general = 'Passwords do not match';
    }

    if (Object.keys(resetErrors).length > 0) {
      setErrors(resetErrors);
      return;
    }

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In production, send to backend with reset code
      console.log('Password reset for:', email);
      navigate('/login');
    } catch (error) {
      setErrors({
        general: 'Failed to reset password. Please try again.',
      });
    }
  };

  return (
    <div className={styles.forgotPasswordContainer}>
      <div className={styles.backgroundDecoration} />

      <div className={styles.card}>
        {/* Step 1: Email */}
        {step === 'email' && (
          <>
            <div className={styles.header}>
              <button
                type="button"
                className={styles.backButton}
                onClick={() => navigate('/login')}
              >
                ← Back
              </button>
              <h1 className={styles.title}>Forgot Password?</h1>
              <p className={styles.subtitle}>Enter your email to receive a reset code</p>
            </div>

            {errors.general && (
              <div className={styles.errorAlert}>
                <span className={styles.errorIcon}>⚠️</span>
                {errors.general}
              </div>
            )}

            <form onSubmit={handleEmailSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  Email Address
                </label>
                <div className={styles.inputWrapper}>
                  <input
                    type="email"
                    id="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    disabled={isLoading}
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    autoComplete="email"
                  />
                  <span className={styles.inputIcon}>✉️</span>
                </div>
                {errors.email && <p className={styles.errorText}>{errors.email}</p>}
              </div>

              <button type="submit" className={styles.submitButton} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className={styles.spinner}></span>
                    Sending...
                  </>
                ) : (
                  'Send Reset Code'
                )}
              </button>
            </form>

            <div className={styles.divider}>
              <span>Remember your password?</span>
            </div>

            <button
              className={styles.secondaryButton}
              onClick={() => navigate('/login')}
              disabled={isLoading}
            >
              Back to Login
            </button>
          </>
        )}

        {/* Step 2: Email Sent Confirmation */}
        {step === 'sent' && (
          <>
            <div className={styles.successContainer}>
              <div className={styles.successIcon}>✅</div>
              <h2 className={styles.successTitle}>Check Your Email</h2>
              <p className={styles.successText}>
                We've sent a password reset code to:
                <strong>{email}</strong>
              </p>
              <p className={styles.successNote}>
                The code will expire in 24 hours. Please check your spam folder if you don't see
                it.
              </p>
            </div>

            <button
              className={styles.submitButton}
              onClick={handleContinueToReset}
              disabled={isLoading}
            >
              I Have My Reset Code
            </button>

            <button
              className={styles.secondaryButton}
              onClick={() => setStep('email')}
              disabled={isLoading}
            >
              Use Different Email
            </button>
          </>
        )}

        {/* Step 3: Reset Password */}
        {step === 'reset' && (
          <>
            <div className={styles.header}>
              <h1 className={styles.title}>Reset Password</h1>
              <p className={styles.subtitle}>Enter the code and your new password</p>
            </div>

            {errors.general && (
              <div className={styles.errorAlert}>
                <span className={styles.errorIcon}>⚠️</span>
                {errors.general}
              </div>
            )}

            <form onSubmit={handlePasswordReset} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="resetCode" className={styles.label}>
                  Reset Code
                </label>
                <input
                  type="text"
                  id="resetCode"
                  placeholder="Enter 6-digit code from email"
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value.toUpperCase())}
                  disabled={isLoading}
                  className={styles.input}
                  maxLength={6}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="newPassword" className={styles.label}>
                  New Password
                </label>
                <div className={styles.inputWrapper}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="newPassword"
                    placeholder="Create a new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={isLoading}
                    className={styles.input}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className={styles.togglePassword}
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword" className={styles.label}>
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isLoading}
                  className={styles.input}
                  autoComplete="new-password"
                />
              </div>

              <button type="submit" className={styles.submitButton} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className={styles.spinner}></span>
                    Resetting...
                  </>
                ) : (
                  'Reset Password'
                )}
              </button>
            </form>

            <button
              className={styles.secondaryButton}
              onClick={() => setStep('email')}
              disabled={isLoading}
            >
              Back
            </button>
          </>
        )}
      </div>

      <div className={styles.footer}>
        <button className={styles.footerLink}>Back to Login</button>
      </div>
    </div>
  );
};

export default ForgotPassword;
