import { EventItem } from '../models/Event';
import { Registration } from '../models/Registration';
import { delay } from '../utils/delay';
import { MOCK_EVENTS } from '../utils/mockData';

/**
 * In-memory copy of events, initialized from seed data.
 * This lets registeredCount change at runtime without mutating the seed.
 */
let events: EventItem[] = [...MOCK_EVENTS];

/** In-memory registrations store */
let registrations: Registration[] = [];

/** Generate a simple mock ID */
const generateId = (): string => 'reg-' + Math.random().toString(36).substring(2, 10);

/** Fetch all events */
export async function getEvents(): Promise<EventItem[]> {
  await delay(300);
  return [...events];
}

/** Fetch a single event by ID */
export async function getEventById(eventId: string): Promise<EventItem> {
  await delay(200);
  const event = events.find((e) => e.id === eventId);
  if (!event) throw new Error('Event not found');
  return { ...event };
}

/**
 * Register a user for an event.
 * Prevents duplicate registrations.
 */
export async function registerForEvent(userId: string, eventId: string): Promise<Registration> {
  await delay(400);

  const existing = registrations.find((r) => r.userId === userId && r.eventId === eventId);
  if (existing) {
    throw new Error('You are already registered for this event');
  }

  const event = events.find((e) => e.id === eventId);
  if (!event) throw new Error('Event not found');

  if (event.registeredCount >= event.capacity) {
    throw new Error('This event is at full capacity');
  }

  // Increment the registered count
  event.registeredCount += 1;

  const registration: Registration = {
    id: generateId(),
    userId,
    eventId,
    registeredAt: new Date().toISOString(),
  };

  registrations.push(registration);
  return registration;
}

/** Get all registrations for a specific user */
export async function getUserRegistrations(userId: string): Promise<Registration[]> {
  await delay(200);
  return registrations.filter((r) => r.userId === userId);
}

/** Check if a user is registered for a specific event */
export async function isUserRegistered(userId: string, eventId: string): Promise<boolean> {
  await delay(100);
  return registrations.some((r) => r.userId === userId && r.eventId === eventId);
}

/** Reset stores -- useful for testing */
export function _resetEventData(): void {
  events = [...MOCK_EVENTS];
  registrations = [];
}
