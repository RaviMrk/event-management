import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { EventItem } from '../models/Event';

interface EventCardProps {
  event: EventItem;
  onPress: () => void;
  /** Whether the current user is registered for this event */
  isRegistered?: boolean;
}

/** Card component used to display an event in lists */
export default function EventCard({ event, onPress, isRegistered }: EventCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* Category badge */}
      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>{event.category}</Text>
      </View>

      <Text style={styles.title}>{event.title}</Text>

      <View style={styles.infoRow}>
        <Text style={styles.infoText}>📅 {event.date}</Text>
        <Text style={styles.infoText}>🕐 {event.time}</Text>
      </View>

      <Text style={styles.venue}>📍 {event.venue}</Text>

      <Text style={styles.description} numberOfLines={2}>
        {event.description}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.capacity}>
          {event.registeredCount}/{event.capacity} registered
        </Text>
        {isRegistered && (
          <View style={styles.registeredBadge}>
            <Text style={styles.registeredText}>Registered ✓</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 8,
  },
  categoryText: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#6B7280',
  },
  venue: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  capacity: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  registeredBadge: {
    backgroundColor: '#D1FAE5',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  registeredText: {
    color: '#059669',
    fontSize: 12,
    fontWeight: '600',
  },
});
