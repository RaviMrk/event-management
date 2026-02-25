import { render, fireEvent, waitFor } from '@testing-library/react-native';
import React from 'react';

import { MOCK_EVENTS } from '../utils/mockData';
import EventDetailsScreen from '../screens/EventDetailsScreen';

const testEvent = MOCK_EVENTS[0];

// Mock event service
jest.mock('../services/eventService', () => ({
  getEventById: jest.fn().mockResolvedValue(MOCK_EVENTS[0]),
  getEvents: jest.fn().mockResolvedValue(MOCK_EVENTS),
}));

// Mock the event context with a toggleable registered state
let mockRegisteredIds: string[] = [];
const mockRegisterForEvent = jest.fn().mockImplementation(async (eventId: string) => {
  mockRegisteredIds = [...mockRegisteredIds, eventId];
});

jest.mock('../store/EventContext', () => ({
  useEvents: () => ({
    events: MOCK_EVENTS,
    registeredEventIds: mockRegisteredIds,
    isLoading: false,
    fetchEvents: jest.fn(),
    registerForEvent: mockRegisterForEvent,
    isRegistered: (id: string) => mockRegisteredIds.includes(id),
  }),
}));

// Suppress Alert.alert in tests
jest.spyOn(require('react-native').Alert, 'alert').mockImplementation(() => {});

// Mock route params
const mockRoute = {
  params: { eventId: testEvent.id },
  key: 'test',
  name: 'EventDetails' as const,
};

const mockNavigation = {} as any;

beforeEach(() => {
  jest.clearAllMocks();
  mockRegisteredIds = [];
});

describe('EventDetailsScreen', () => {
  it('renders event details after loading', async () => {
    const { findByText } = render(
      <EventDetailsScreen route={mockRoute} navigation={mockNavigation} />,
    );

    expect(await findByText(testEvent.title)).toBeTruthy();
    expect(await findByText(testEvent.description)).toBeTruthy();
    expect(await findByText(testEvent.venue)).toBeTruthy();
  });

  it('shows "Register for this Event" button when not registered', async () => {
    const { findByTestId } = render(
      <EventDetailsScreen route={mockRoute} navigation={mockNavigation} />,
    );

    const button = await findByTestId('register-event-button');
    expect(button).toBeTruthy();
  });

  it('calls registerForEvent when register button is pressed', async () => {
    const { findByTestId } = render(
      <EventDetailsScreen route={mockRoute} navigation={mockNavigation} />,
    );

    const button = await findByTestId('register-event-button');
    fireEvent.press(button);

    await waitFor(() => {
      expect(mockRegisterForEvent).toHaveBeenCalledWith(testEvent.id);
    });
  });

  it('shows "Registered" state after successful registration', async () => {
    // Start already registered
    mockRegisteredIds = [testEvent.id];

    const { findByTestId, queryByTestId } = render(
      <EventDetailsScreen route={mockRoute} navigation={mockNavigation} />,
    );

    // Should show registered badge, not the register button
    expect(await findByTestId('registered-badge')).toBeTruthy();
    expect(queryByTestId('register-event-button')).toBeNull();
  });
});
