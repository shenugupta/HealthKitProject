
import {
    TextInput,
    StyleSheet,
    View,
    Text,
    TextInputProps,
  } from 'react-native';
  
  import { colors } from '@/theme/colors';
  import { spacing } from '@/theme/spacing';
  
  interface AppInputProps extends TextInputProps {
    label: string;
    error?: string;
  }
  
  export default function AppInput({
    label,
    error,
    ...props
  }: AppInputProps) {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>{label}</Text>
  
        <TextInput
          {...props}
          accessibilityLabel={label}
          placeholderTextColor={colors.textSecondary}
          style={[
            styles.input,
            error && styles.errorInput,
          ]}
        />
  
        {error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : null}
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      marginBottom: spacing.four,
    },
  
    label: {
      fontSize: 14,
      fontWeight: '600',
      marginBottom: spacing.two,
      color: colors.text,
    },
  
    input: {
      minHeight: 48,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 8,
      paddingHorizontal: spacing.three,
      fontSize: 16,
      color: colors.text,
    },
  
    errorInput: {
      borderColor: colors.error,
    },
  
    errorText: {
      color: colors.error,
      marginTop: spacing.one,
      fontSize: 12,
    },
  });
  