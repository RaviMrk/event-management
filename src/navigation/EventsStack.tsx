import { createNativeStackNavigator } from '@react-navigation/native-stack';

import EventDetailsScreen from '../screens/EventDetailsScreen';
import EventsListScreen from '../screens/EventsListScreen';
import { EventsStackParamList } from './types';

const Stack = createNativeStackNavigator<EventsStackParamList>();

/** Stack navigator for the Events tab (list -> details) */
export default function EventsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#4F46E5' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="EventsList" component={EventsListScreen} options={{ title: 'Events' }} />
      <Stack.Screen
        name="EventDetails"
        component={EventDetailsScreen}
        options={{ title: 'Event Details' }}
      />
    </Stack.Navigator>
  );
}
