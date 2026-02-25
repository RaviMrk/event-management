import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';

import { useAuth } from '../store/AuthContext';
import AuthStack from './AuthStack';
import MainTabs from './MainTabs';

/**
 * Root navigator that switches between auth and main flows
 * based on whether the user is authenticated.
 */
export default function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  // Show a loading spinner while rehydrating session from AsyncStorage
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <NavigationContainer>{isAuthenticated ? <MainTabs /> : <AuthStack />}</NavigationContainer>
  );
}
