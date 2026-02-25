import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import MyRegistrationsScreen from '../screens/MyRegistrationsScreen';
import { useAuth } from '../store/AuthContext';
import EventsStack from './EventsStack';
import { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabs() {
  const { logout } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#4F46E5' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '600' },
        tabBarActiveTintColor: '#4F46E5',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      }}
    >
      <Tab.Screen
        name="EventsTab"
        component={EventsStack}
        options={{
          headerShown: false,
          title: 'Events',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>📅</Text>,
        }}
      />
      <Tab.Screen
        name="MyRegistrations"
        component={MyRegistrationsScreen}
        options={{
          title: 'My Events',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🎟️</Text>,
          headerRight: () => (
            <Text
              onPress={logout}
              style={{ color: '#fff', marginRight: 16, fontSize: 14, fontWeight: '600' }}
            >
              Logout
            </Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}
