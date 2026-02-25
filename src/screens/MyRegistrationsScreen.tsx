import { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import EventCard from '../components/EventCard';
import { EventItem } from '../models/Event';
import { useEvents } from '../store/EventContext';

export default function MyRegistrationsScreen() {
  const { events, registeredEventIds } = useEvents();

  // Filter events to only show the ones the user has registered for
  const myEvents = useMemo(
    () => events.filter((e) => registeredEventIds.includes(e.id)),
    [events, registeredEventIds],
  );

  const renderItem = useCallback(
    ({ item }: { item: EventItem }) => (
      <EventCard event={item} onPress={() => {}} isRegistered />
    ),
    [],
  );

  const keyExtractor = useCallback((item: EventItem) => item.id, []);

  if (myEvents.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🎟️</Text>
        <Text style={styles.emptyTitle}>No Registrations Yet</Text>
        <Text style={styles.emptySubtitle}>
          Browse events and register to see them here
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={myEvents}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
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
    padding: 24,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
