import Feather from '@expo/vector-icons/Feather';
import { useEffect } from 'react';
import { AccessibilityInfo, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton, TextButton } from '../ui/Buttons';
import { Reveal } from '../ui/Motion';
import { colors } from '../ui/theme';
import type { Topic } from './types';

type Props = {
  topic: Topic;
  score: number;
  onRetry: () => void;
  onExit: () => void;
};

export function ResultsScreen({ topic, score, onRetry, onExit }: Props) {
  const total = topic.questions.length;
  const result = `${score} of ${total} correct`;
  const message = score === total ? 'You got them all right!' : score === 0 ? 'Keep practising!' : 'Good effort!';

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(`Practice complete. ${result}. ${message}`);
  }, [result, message]);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.summary}>
        <Reveal>
          <View style={styles.badge}>
            <Feather name="check" size={40} color={colors.teal} accessible={false} />
          </View>
          <Text style={styles.heading} accessibilityRole="header">Practice complete!</Text>
          <Text style={styles.score}>{result}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Remember</Text>
            {topic.options.map(option => (
              <View key={option.id} style={styles.row} accessible>
                <Text style={styles.label}>{option.label}</Text>
                <Text style={styles.meaning}>{option.meaning}</Text>
              </View>
            ))}
          </View>
        </Reveal>
      </View>
      <PrimaryButton label="Practise again" icon="rotate-ccw" onPress={onRetry} />
      <TextButton label="Choose another topic" onPress={onExit} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: 22, paddingBottom: 12, gap: 8 },
  summary: { flexGrow: 1, justifyContent: 'center', paddingVertical: 30 },
  badge: {
    width: 84, height: 84, alignItems: 'center', justifyContent: 'center', backgroundColor: '#D9F3EC',
    alignSelf: 'center', borderRadius: 42, marginBottom: 24,
  },
  heading: { fontSize: 30, letterSpacing: -0.8, fontWeight: '800', color: colors.text, textAlign: 'center' },
  score: { fontSize: 24, fontWeight: '700', color: colors.teal, textAlign: 'center', marginTop: 16 },
  message: { fontSize: 17, color: colors.muted, textAlign: 'center', marginTop: 8 },
  card: { marginTop: 34, borderRadius: 22, padding: 21, backgroundColor: colors.paper, borderColor: colors.line, borderWidth: 1 },
  cardTitle: { fontWeight: '700', fontSize: 18, color: colors.text },
  row: {
    marginTop: 15, paddingTop: 15, borderTopColor: colors.line, borderTopWidth: 1,
    flexDirection: 'row', justifyContent: 'space-between', gap: 12,
  },
  label: { color: colors.teal, fontWeight: '700', fontSize: 19 },
  meaning: { color: colors.text, fontSize: 18, flexShrink: 1 },
});
