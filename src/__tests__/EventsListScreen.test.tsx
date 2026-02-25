import { render } from '@testing-library/react-native';
import React from 'react';

import { MOCK_EVENTS } from '../utils/mockData';
import EventsListScreen from '../screens/EventsListScreen';

// Mock the event context
const mockFetchEvents = jest.fn();
const mockIsRegistered = jest.fn().mockReturnValue(false);

jest.mock('../store/EventContext', () => ({
  useEvents: () => ({
    events: MOCK_EVENTS,
    registeredEventIds: [],
    isLoading: false,
    fetchEvents: mockFetchEvents,
    registerForEvent: jest.fn(),
    isRegistered: mockIsRegistered,
  }),
}));

// Mock navigation
const mockNavigate = jest.fn();
const mockNavigation = {
  navigate: mockNavigate,
} as any;

beforeEach(() => {
  jest.clearAllMocks();
});

describe('EventsListScreen', () => {
  it('renders all mock events', () => {
    const { getByText } = render(
      <EventsListScreen navigation={mockNavigation} />,
    );

    // Check that event titles are rendered
    expect(getByText('React Native Workshop')).toBeTruthy();
    expect(getByText('AI & Machine Learning Summit')).toBeTruthy();
    expect(getByText('Startup Pitch Night')).toBeTruthy();
  });

  it('calls fetchEvents on mount', () => {
    render(<EventsListScreen navigation={mockNavigation} />);
    expect(mockFetchEvents).toHaveBeenCalled();
  });

  it('displays event details like venue and date', () => {
    const { getByText } = render(
      <EventsListScreen navigation={mockNavigation} />,
    );

    expect(getByText('📅 2026-03-15')).toBeTruthy();
    expect(getByText('📍 Tech Hub, San Francisco')).toBeTruthy();
  });

  it('shows category badges', () => {
    const { getAllByText } = render(
      <EventsListScreen navigation={mockNavigation} />,
    );

    // Multiple events have the Technology category
    const techBadges = getAllByText('Technology');
    expect(techBadges.length).toBeGreaterThan(0);
  });
});
