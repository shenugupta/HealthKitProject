
import {
    Pressable,
    Text,
    StyleSheet,
    ActivityIndicator,
  } from 'react-native';
  
  // eslint-disable-next-line import/no-unresolved
  import { colors } from '@/theme/colors';
  import { spacing } from '@/theme/spacing';
  
  interface ButtonProps {
    title: string;
    onPress: () => void;
    disabled?: boolean;
    loading?: boolean;
  }
  
  export default function Button({
    title,
    onPress,
    disabled = false,
    loading = false,
  }: ButtonProps) {
    const isDisabled = disabled || loading;
  
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        disabled={isDisabled}
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
          isDisabled && styles.disabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text style={styles.text}>{title}</Text>
        )}
      </Pressable>
    );
  }
  
  const styles = StyleSheet.create({
    button: {
      minHeight: 48,
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.four,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
  
    pressed: {
      opacity: 0.8,
    },
  
    disabled: {
      opacity: 0.5,
    },
  
    text: {
      color: colors.white,
      fontSize: 16,
      fontWeight: '600',
    },
  });
  