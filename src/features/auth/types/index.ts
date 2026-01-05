export type User = {
  email: string;
  name?: string;
  id?: string;
};

export type AuthResponse = {
  message: string;
  user: string; // The backend returns the email as "user"
};

export type LoginCredentials = {
  email: string;
  password: string;
};
