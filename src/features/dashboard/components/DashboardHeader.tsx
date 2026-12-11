
import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Colors } from '@/theme/Colors';

interface DashboardHeaderProps {
  userName?: string;
}

export function DashboardHeader({
  userName = 'User',
}: DashboardHeaderProps) {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? 'Good morning'
      : hour < 17
        ? 'Good afternoon'
        : 'Good evening';

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.greeting}>{greeting},</Text>
        <Text style={styles.name}>{userName} 👋</Text>
        <Text style={styles.subtitle}>
          Here's your health overview
        </Text>
      </View>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {userName.charAt(0).toUpperCase()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  name: {
    fontSize: 25,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 3,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 6,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 20,
  },
});
