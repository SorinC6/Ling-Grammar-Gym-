import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../ui/theme';
import type { Question, Topic } from './types';

type Props = {
  question: Question;
  word?: string;
  hint?: Topic['options'];
};

export function QuestionCard({ question, word, hint }: Props) {
  const { prompt, context } = question;
  const serbian = prompt.language === 'sr';
  const lead = serbian ? prompt.introduction : prompt.phrase;
  const spokenSentence = [lead, word ?? 'Blank', prompt.ending].filter(Boolean).join(' ');

  return (
    <View style={styles.card}>
      <Text style={styles.context}>{context}</Text>
      <View accessible accessibilityLabel={spokenSentence} style={styles.prompt}>
        {lead && <Text style={serbian ? styles.sentence : styles.phrase}>{lead}</Text>}
        <Text style={styles.sentence}>
          <Text style={styles.word}>{word ?? '_____'}</Text> {prompt.ending}
        </Text>
      </View>
      {word && serbian && <Text style={styles.translation}>{prompt.translation}</Text>}
      {hint && (
        <View style={styles.hint}>
          <Feather name="info" size={17} color={colors.teal} accessible={false} />
          <Text style={styles.hintText}>
            {hint.map(option => `${option.label} = ${option.meaning.toLowerCase()}`).join('   ·   ')}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.mint, padding: 20, borderRadius: 22, gap: 15 },
  context: { fontSize: 16, color: '#315851', lineHeight: 23 },
  prompt: { gap: 3 },
  phrase: { color: '#315851', fontSize: 16, fontWeight: '600', marginBottom: 8 },
  sentence: { fontSize: 22, lineHeight: 30, color: colors.text, fontWeight: '700', letterSpacing: -0.35 },
  word: { color: colors.teal },
  translation: { color: '#315851', fontSize: 16, lineHeight: 22 },
  hint: {
    flexDirection: 'row', gap: 8, alignItems: 'center',
    borderTopColor: '#BFDCD6', borderTopWidth: 1, paddingTop: 14,
  },
  hintText: { flexShrink: 1, color: '#235E55', fontSize: 15, fontWeight: '600' },
});
