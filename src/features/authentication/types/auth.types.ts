
export interface AuthUser {
    id: string;
    name: string;
    email: string;
  }
  
  export interface LoginCredentials {
    email: string;
    password: string;
  }
  
  export interface AuthSession {
    accessToken: string;
    user: AuthUser;
  }
  
  export type AuthStatus =
    | 'checking'
    | 'authenticated'
    | 'unauthenticated';
  