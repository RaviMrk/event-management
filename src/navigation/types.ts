/** Navigation param list for the Auth stack (unauthenticated users) */
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

/** Navigation param list for the Events stack (inside the Events tab) */
export type EventsStackParamList = {
  EventsList: undefined;
  EventDetails: { eventId: string };
};

/** Navigation param list for the bottom tab navigator */
export type MainTabParamList = {
  EventsTab: undefined;
  MyRegistrations: undefined;
};
