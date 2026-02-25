import AsyncStorage from '@react-native-async-storage/async-storage';

/** Keys used in AsyncStorage */
const KEYS = {
  SESSION: '@eventmanager/session',
  REGISTRATIONS: '@eventmanager/registrations',
} as const;

/** Session data persisted across app launches */
export interface SessionData {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

// ── Session persistence ──────────────────────────────────────────────

export async function saveSession(session: SessionData): Promise<void> {
  await AsyncStorage.setItem(KEYS.SESSION, JSON.stringify(session));
}

export async function getSession(): Promise<SessionData | null> {
  const raw = await AsyncStorage.getItem(KEYS.SESSION);
  if (!raw) return null;
  return JSON.parse(raw) as SessionData;
}

export async function clearSession(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.SESSION);
}

// ── Registration persistence ─────────────────────────────────────────

/** Stored as a mapping: { [userId]: eventId[] } */
type RegistrationMap = Record<string, string[]>;

export async function getRegistrations(userId: string): Promise<string[]> {
  const raw = await AsyncStorage.getItem(KEYS.REGISTRATIONS);
  if (!raw) return [];
  const map: RegistrationMap = JSON.parse(raw);
  return map[userId] ?? [];
}

export async function addRegistration(userId: string, eventId: string): Promise<void> {
  const raw = await AsyncStorage.getItem(KEYS.REGISTRATIONS);
  const map: RegistrationMap = raw ? JSON.parse(raw) : {};
  const userRegs = map[userId] ?? [];

  if (!userRegs.includes(eventId)) {
    map[userId] = [...userRegs, eventId];
    await AsyncStorage.setItem(KEYS.REGISTRATIONS, JSON.stringify(map));
  }
}

export async function clearRegistrations(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.REGISTRATIONS);
}
