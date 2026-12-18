import { useEffect } from 'react';
import { AccessibilityInfo, StyleSheet, Text, View } from 'react-native';
import { Reveal } from '../ui/Motion';
import { colors } from '../ui/theme';

type Props = { correct: boolean; message: string; sentence: string };

export function FeedbackPanel({ correct, message, sentence }: Props) {
  const title = correct ? 'That’s right!' : 'Not quite';

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(`${title} ${message} ${sentence}`);
  }, [message, sentence, title]);

  return (
    <Reveal>
      <View accessible style={[styles.feedback, !correct && styles.correction]}>
        <Text style={[styles.title, !correct && styles.error]}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
      </View>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  feedback: { backgroundColor: colors.successTint, padding: 17, borderRadius: 17, gap: 5, marginTop: 18 },
  correction: { backgroundColor: colors.errorTint },
  title: { fontSize: 18, fontWeight: '700', color: colors.success },
  error: { color: colors.error },
  message: { color: colors.text, fontSize: 16, lineHeight: 23 },
});
