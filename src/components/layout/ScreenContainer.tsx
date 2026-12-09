
import {
    View,
    StyleSheet,
    SafeAreaView,
    ViewProps,
  } from 'react-native';
  
  import { colors } from '@/theme/colors';
  import { spacing } from '@/theme/spacing';
  
  interface ScreenContainerProps extends ViewProps {
    children: React.ReactNode;
  }
  
  export default function ScreenContainer({
    children,
    style,
    ...props
  }: ScreenContainerProps) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.container, style]} {...props}>
          {children}
        </View>
      </SafeAreaView>
    );
  }
  
  const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
  
    container: {
      flex: 1,
      padding: spacing.four,
    },
  });
  