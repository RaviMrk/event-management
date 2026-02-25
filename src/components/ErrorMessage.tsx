import { StyleSheet, Text, View } from 'react-native';

interface ErrorMessageProps {
  message: string | undefined;
}

/** Displays an inline error message in red */
export default function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  text: {
    color: '#DC2626',
    fontSize: 14,
    textAlign: 'center',
  },
});
