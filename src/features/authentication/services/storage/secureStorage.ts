
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const WEB_PREFIX = 'healthmonitor_';

export async function saveAccessToken(token: string): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.setItem(`${WEB_PREFIX}access_token`, token);
    return;
  }

  await SecureStore.setItemAsync('access_token', token);
}

export async function getAccessToken(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return localStorage.getItem(`${WEB_PREFIX}access_token`);
  }

  return SecureStore.getItemAsync('access_token');
}


export async function clearAccessToken(): Promise<void> {
    if (Platform.OS === 'web') {
      localStorage.removeItem('healthmonitor_access_token');
      return;
    }
  
    await SecureStore.deleteItemAsync('access_token');
  }
  