import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useAuth } from '../context/AuthContext';
import theme from '../theme';

const HomeScreen: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.greeting, { color: theme.colors.text }]}>Welcome back! 🏠</Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>{user?.name || user?.email}</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>Ready to find your next stay?</Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={() => logout()} activeOpacity={0.85}>
        <Text style={styles.logoutButtonText}>Log Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', paddingHorizontal: theme.spacing.lg },
  content: { alignItems: 'center', marginTop: theme.spacing.xxl * 2 },
  greeting: { fontSize: 20, fontWeight: '500', marginBottom: theme.spacing.md },
  title: { fontSize: theme.typography.sizes.h1, fontWeight: '700', marginBottom: theme.spacing.md },
  subtitle: { fontSize: theme.typography.sizes.bodySmall, fontWeight: '400' },
  logoutButton: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    marginBottom: theme.spacing.xxl,
  },
  logoutButtonText: {
    color: theme.colors.primary,
    fontSize: theme.typography.sizes.body,
    fontWeight: '700',
  },
});

export default HomeScreen;
