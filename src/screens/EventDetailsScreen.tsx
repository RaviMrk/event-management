import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import ErrorMessage from '../components/ErrorMessage';
import { EventItem } from '../models/Event';
import { EventsStackParamList } from '../navigation/types';
import * as eventService from '../services/eventService';
import { useEvents } from '../store/EventContext';

type Props = NativeStackScreenProps<EventsStackParamList, 'EventDetails'>;

export default function EventDetailsScreen({ route }: Props) {
  const { eventId } = route.params;
  const { registerForEvent, isRegistered } = useEvents();

  const [event, setEvent] = useState<EventItem | null>(null);
  const [isLoadingEvent, setIsLoadingEvent] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  const registered = isRegistered(eventId);

  // Fetch event details
  useEffect(() => {
    const loadEvent = async () => {
      try {
        const data = await eventService.getEventById(eventId);
        setEvent(data);
      } catch {
        setError('Failed to load event details');
      } finally {
        setIsLoadingEvent(false);
      }
    };
    loadEvent();
  }, [eventId]);

  const handleRegister = useCallback(async () => {
    setError('');
    setIsRegistering(true);
    try {
      await registerForEvent(eventId);
      // Refresh event data to show updated count
      const updated = await eventService.getEventById(eventId);
      setEvent(updated);
      Alert.alert('Success', 'You have been registered for this event!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setIsRegistering(false);
    }
  }, [eventId, registerForEvent]);

  if (isLoadingEvent) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  if (!event) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Event not found</Text>
      </View>
    );
  }

  const isFull = event.registeredCount >= event.capacity;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Category badge */}
      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>{event.category}</Text>
      </View>

      <Text style={styles.title}>{event.title}</Text>

      {/* Event info */}
      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📅 Date</Text>
          <Text style={styles.infoValue}>{event.date}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>🕐 Time</Text>
          <Text style={styles.infoValue}>{event.time}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📍 Venue</Text>
          <Text style={styles.infoValue}>{event.venue}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>👥 Capacity</Text>
          <Text style={styles.infoValue}>
            {event.registeredCount} / {event.capacity}
          </Text>
        </View>
      </View>

      {/* Description */}
      <View style={styles.descriptionSection}>
        <Text style={styles.sectionTitle}>About this Event</Text>
        <Text style={styles.description}>{event.description}</Text>
      </View>

      <ErrorMessage message={error} />

      {/* Register button */}
      {registered ? (
        <View style={styles.registeredButton} testID="registered-badge">
          <Text style={styles.registeredButtonText}>✓ Registered</Text>
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.registerButton, (isFull || isRegistering) && styles.disabledButton]}
          onPress={handleRegister}
          disabled={isFull || isRegistering}
          testID="register-event-button"
        >
          {isRegistering ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.registerButtonText}>
              {isFull ? 'Event Full' : 'Register for this Event'}
            </Text>
          )}
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    padding: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  errorText: {
    fontSize: 16,
    color: '#DC2626',
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 12,
  },
  categoryText: {
    color: '#4F46E5',
    fontSize: 13,
    fontWeight: '600',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 20,
  },
  infoSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  infoLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  descriptionSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 24,
  },
  registerButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  registeredButton: {
    backgroundColor: '#D1FAE5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  registeredButtonText: {
    color: '#059669',
    fontSize: 16,
    fontWeight: '700',
  },
  disabledButton: {
    opacity: 0.6,
  },
});
