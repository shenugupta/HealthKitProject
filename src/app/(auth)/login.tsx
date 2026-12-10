
import { View, Text, StyleSheet } from 'react-native';

import Button from '@/components/ui/Button';
import AppInput from '@/components/ui/AppInput';
import ScreenContainer from '@/components/layout/ScreenContainer';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function LoginScreen() {
  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>HealthMonitor</Text>

        <Text style={styles.subtitle}>
          Welcome back. Sign in to continue.
        </Text>

        <AppInput
          label="Email"
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <AppInput
          label="Password"
          placeholder="Enter your password"
          secureTextEntry
        />

        <Button
          title="Login"
          onPress={() => {
            console.log('Login pressed');
          }}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },

  content: {
    gap: spacing.three,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },

  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: spacing.four,
  },
});
