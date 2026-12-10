
const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error('API URL is not configured');
}

export const appConfig = {
  apiUrl,
  environment:
    process.env.EXPO_PUBLIC_APP_ENV ?? 'development',
};
