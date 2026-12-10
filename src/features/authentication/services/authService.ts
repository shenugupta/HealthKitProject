
import type {
    AuthSession,
    LoginCredentials,
  } from '../types/auth.types';
  
  const DEMO_EMAIL = 'demo@healthmonitor.com';
  const DEMO_PASSWORD = 'Health123!';
  
  const demoUser = {
    id: 'user-001',
    name: 'Health Monitor User',
    email: DEMO_EMAIL,
  };
  
  export const authService = {
    async login(
      credentials: LoginCredentials,
    ): Promise<AuthSession> {
      // Simulate a network request.
      await new Promise((resolve) => setTimeout(resolve, 700));
  
      const email = credentials.email.trim().toLowerCase();
  
      if (
        email !== DEMO_EMAIL ||
        credentials.password !== DEMO_PASSWORD
      ) {
        throw new Error('Invalid email or password.');
      }
  
      return {
        accessToken: `mock-session:${DEMO_EMAIL}`,
        user: demoUser,
      };
    },
  
    async getCurrentUser(token: string) {
      await new Promise((resolve) => setTimeout(resolve, 300));
  
      if (token !== `mock-session:${DEMO_EMAIL}`) {
        throw new Error('Invalid or expired session.');
      }
  
      return demoUser;
    },
  };
  