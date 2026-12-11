
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from 'react-native';
  
  import { Colors } from '@/theme/Colors';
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
      color: Colors.text,
    },
  
    input: {
      minHeight: 48,
      borderWidth: 1,
      borderColor: Colors.border,
      borderRadius: 8,
      paddingHorizontal: spacing.three,
      fontSize: 16,
      color: Colors.text,
    },
  
    errorInput: {
      borderColor: Colors.error,
    },
  
    errorText: {
      color: Colors.error,
      marginTop: spacing.one,
      fontSize: 12,
    },
  });
  