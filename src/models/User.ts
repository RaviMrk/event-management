import { z } from 'zod';

/** Represents a registered user in the system */
export interface User {
  id: string;
  name: string;
  email: string;
}

/** Internal representation stored by mock auth service (includes hashed password) */
export interface StoredUser extends User {
  password: string;
}

/** Response returned on successful login or registration */
export interface AuthResponse {
  user: User;
  token: string;
}

/** Zod schema for the login form */
export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

/** Zod schema for the registration form */
export const registerSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
