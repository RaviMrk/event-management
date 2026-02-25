import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useEffect } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';

import EventCard from '../components/EventCard';
import { EventItem } from '../models/Event';
import { EventsStackParamList } from '../navigation/types';
import { useEvents } from '../store/EventContext';

type EventsListNavigationProp = NativeStackNavigationProp<EventsStackParamList, 'EventsList'>;

interface Props {
  navigation: EventsListNavigationProp;
}

export default function EventsListScreen({ navigation }: Props) {
  const { events, isLoading, fetchEvents, isRegistered } = useEvents();

  // Fetch events on mount
  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleEventPress = useCallback(
    (eventId: string) => {
      navigation.navigate('EventDetails', { eventId });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: EventItem }) => (
      <EventCard
        event={item}
        onPress={() => handleEventPress(item.id)}
        isRegistered={isRegistered(item.id)}
      />
    ),
    [handleEventPress, isRegistered],
  );

  const keyExtractor = useCallback((item: EventItem) => item.id, []);

  if (!isLoading && events.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No events available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={fetchEvents} tintColor="#4F46E5" />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    paddingVertical: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  emptyText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
});
