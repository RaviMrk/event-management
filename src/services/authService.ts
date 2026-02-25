import { AuthResponse, StoredUser, User } from '../models/User';
import { delay } from '../utils/delay';

/**
 * In-memory user store. Simulates a database.
 * Persists only for the lifetime of the JS bundle.
 */
let users: StoredUser[] = [];

/** Generates a simple mock UUID */
const generateId = (): string => 'user-' + Math.random().toString(36).substring(2, 10);

/** Generates a mock JWT-style token */
const generateToken = (): string => 'tok-' + Math.random().toString(36).substring(2, 18);

/**
 * Register a new user.
 * Rejects if an account with the same email already exists.
 */
export async function register(
  name: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  await delay(400);

  const normalizedEmail = email.toLowerCase().trim();
  const existing = users.find((u) => u.email === normalizedEmail);
  if (existing) {
    throw new Error('An account with this email already exists');
  }

  const newUser: StoredUser = {
    id: generateId(),
    name: name.trim(),
    email: normalizedEmail,
    password,
  };

  users.push(newUser);

  const user: User = { id: newUser.id, name: newUser.name, email: newUser.email };
  return { user, token: generateToken() };
}

/**
 * Login with email and password.
 * Rejects if credentials are invalid.
 */
export async function login(email: string, password: string): Promise<AuthResponse> {
  await delay(300);

  const normalizedEmail = email.toLowerCase().trim();
  const found = users.find((u) => u.email === normalizedEmail && u.password === password);
  if (!found) {
    throw new Error('Invalid email or password');
  }

  const user: User = { id: found.id, name: found.name, email: found.email };
  return { user, token: generateToken() };
}

/**
 * Reset the in-memory user store.
 * Useful for testing.
 */
export function _resetUsers(): void {
  users = [];
}

/**
 * Get current user count.
 * Useful for testing.
 */
export function _getUserCount(): number {
  return users.length;
}
