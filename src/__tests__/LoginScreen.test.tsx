import { fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';

import LoginScreen from '../screens/LoginScreen';

// Mock the auth context
const mockLogin = jest.fn();
jest.mock('../store/AuthContext', () => ({
  useAuth: () => ({
    login: mockLogin,
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    register: jest.fn(),
    logout: jest.fn(),
  }),
}));

// Mock navigation
const mockNavigate = jest.fn();
const mockNavigation = {
  navigate: mockNavigate,
  goBack: jest.fn(),
} as any;

beforeEach(() => {
  jest.clearAllMocks();
});

describe('LoginScreen', () => {
  it('renders the login form correctly', () => {
    const { getByTestId, getByText } = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    expect(getByText('Welcome Back')).toBeTruthy();
    expect(getByTestId('email-input')).toBeTruthy();
    expect(getByTestId('password-input')).toBeTruthy();
    expect(getByTestId('login-button')).toBeTruthy();
  });

  it('shows validation errors for empty fields', async () => {
    const { getByTestId, findByText } = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    fireEvent.press(getByTestId('login-button'));

    // Wait for zod validation messages to appear
    expect(await findByText('Please enter a valid email address')).toBeTruthy();
    expect(await findByText('Password must be at least 6 characters')).toBeTruthy();
  });

  it('shows validation error for invalid email', async () => {
    const { getByTestId, findByText } = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    fireEvent.changeText(getByTestId('email-input'), 'not-an-email');
    fireEvent.changeText(getByTestId('password-input'), 'password123');
    fireEvent.press(getByTestId('login-button'));

    expect(await findByText('Please enter a valid email address')).toBeTruthy();
  });

  it('shows validation error for short password', async () => {
    const { getByTestId, findByText } = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    fireEvent.changeText(getByTestId('email-input'), 'test@example.com');
    fireEvent.changeText(getByTestId('password-input'), '123');
    fireEvent.press(getByTestId('login-button'));

    expect(await findByText('Password must be at least 6 characters')).toBeTruthy();
  });

  it('calls login with correct data on valid submission', async () => {
    mockLogin.mockResolvedValueOnce(undefined);

    const { getByTestId } = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    fireEvent.changeText(getByTestId('email-input'), 'test@example.com');
    fireEvent.changeText(getByTestId('password-input'), 'password123');
    fireEvent.press(getByTestId('login-button'));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
    });
  });

  it('displays server error when login fails', async () => {
    mockLogin.mockRejectedValueOnce(new Error('Invalid email or password'));

    const { getByTestId, findByText } = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    fireEvent.changeText(getByTestId('email-input'), 'test@example.com');
    fireEvent.changeText(getByTestId('password-input'), 'wrongpassword');
    fireEvent.press(getByTestId('login-button'));

    expect(await findByText('Invalid email or password')).toBeTruthy();
  });

  it('navigates to Register screen', () => {
    const { getByText } = render(
      <LoginScreen navigation={mockNavigation} />,
    );

    fireEvent.press(getByText('Sign Up'));
    expect(mockNavigate).toHaveBeenCalledWith('Register');
  });
});
