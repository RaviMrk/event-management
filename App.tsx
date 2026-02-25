import { StatusBar } from 'expo-status-bar';

import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/store/AuthContext';
import { EventProvider } from './src/store/EventContext';

export default function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <StatusBar style="light" />
        <AppNavigator />
      </EventProvider>
    </AuthProvider>
  );
}
