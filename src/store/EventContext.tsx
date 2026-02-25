import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { EventItem } from '../models/Event';
import * as eventService from '../services/eventService';
import * as storageService from '../services/storageService';
import { useAuth } from './AuthContext';

interface EventContextValue {
  /** All available events */
  events: EventItem[];
  /** IDs of events the current user registered for */
  registeredEventIds: string[];
  /** Whether events are being loaded */
  isLoading: boolean;
  /** Fetch / refresh the events list */
  fetchEvents: () => Promise<void>;
  /** Register the current user for an event */
  registerForEvent: (eventId: string) => Promise<void>;
  /** Check if current user is registered for a given event */
  isRegistered: (eventId: string) => boolean;
}

const EventContext = createContext<EventContextValue | undefined>(undefined);

export function EventProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load registered event IDs from AsyncStorage when user changes
  useEffect(() => {
    if (!user) {
      setRegisteredEventIds([]);
      return;
    }
    const loadRegistrations = async () => {
      const ids = await storageService.getRegistrations(user.id);
      setRegisteredEventIds(ids);
    };
    loadRegistrations();
  }, [user]);

  const fetchEvents = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await eventService.getEvents();
      setEvents(data);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const registerForEvent = useCallback(
    async (eventId: string) => {
      if (!user) throw new Error('Must be logged in to register for an event');

      await eventService.registerForEvent(user.id, eventId);
      await storageService.addRegistration(user.id, eventId);
      setRegisteredEventIds((prev) => [...prev, eventId]);

      // Refresh events to get updated registeredCount
      const updatedEvents = await eventService.getEvents();
      setEvents(updatedEvents);
    },
    [user],
  );

  const isRegistered = useCallback(
    (eventId: string): boolean => {
      return registeredEventIds.includes(eventId);
    },
    [registeredEventIds],
  );

  const value = useMemo<EventContextValue>(
    () => ({
      events,
      registeredEventIds,
      isLoading,
      fetchEvents,
      registerForEvent,
      isRegistered,
    }),
    [events, registeredEventIds, isLoading, fetchEvents, registerForEvent, isRegistered],
  );

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
}

/** Hook to access event state and actions. Must be used inside EventProvider. */
export function useEvents(): EventContextValue {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
}
