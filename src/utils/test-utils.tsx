import { NavigationContainer } from '@react-navigation/native';
import { render, RenderOptions } from '@testing-library/react-native';
import React from 'react';

/**
 * Custom render that wraps components in NavigationContainer.
 * Use this for any screen-level tests that need navigation context.
 */
export function renderWithNavigation(
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) {
  return render(ui, {
    wrapper: ({ children }) => <NavigationContainer>{children}</NavigationContainer>,
    ...options,
  });
}

/**
 * Mock for the useAuth hook.
 * Tests can override individual values as needed.
 */
export const createMockAuthContext = (overrides = {}) => ({
  user: { id: 'test-user-1', name: 'Test User', email: 'test@example.com' },
  token: 'mock-token',
  isAuthenticated: true,
  isLoading: false,
  login: jest.fn(),
  register: jest.fn(),
  logout: jest.fn(),
  ...overrides,
});

/**
 * Mock for the useEvents hook.
 * Tests can override individual values as needed.
 */
export const createMockEventContext = (overrides = {}) => ({
  events: [],
  registeredEventIds: [],
  isLoading: false,
  fetchEvents: jest.fn(),
  registerForEvent: jest.fn(),
  isRegistered: jest.fn().mockReturnValue(false),
  ...overrides,
});
