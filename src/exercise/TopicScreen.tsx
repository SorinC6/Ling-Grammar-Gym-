import Feather from '@expo/vector-icons/Feather';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Reveal } from '../ui/Motion';
import { colors } from '../ui/theme';
import { topics } from './content/topics';
import type { Topic } from './types';

const palettes = [
  { background: '#DAF3EB', accent: '#08796F', ink: '#125950', shadow: '#B3E3D7' },
  { background: '#FCEBD9', accent: '#B34D23', ink: '#853D21', shadow: '#F6D3B4' },
];

type TopicCardProps = {
  topic: Topic;
  palette: typeof palettes[number];
  onPress: () => void;
};

function TopicCard({ topic, palette, onPress }: TopicCardProps) {
  const { width, fontScale } = useWindowDimensions();
  const compact = width < 360 || fontScale > 1.15;
  const labels = topic.options.map(option => option.label);
  const count = topic.questions.length;
  const quantity = count === 1 ? '1 question' : `${count} questions`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${topic.title} ${topic.description}. ${labels.join(' or ')}. ${quantity}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: palette.background },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.row}>
        <View style={styles.copy}>
          <Text style={styles.title}>{topic.title}</Text>
          <Text style={styles.description}>{topic.description}</Text>
        </View>
        <View style={styles.arrow}>
          <Feather name="arrow-right" size={23} color={palette.ink} accessible={false} />
        </View>
      </View>
      <View style={[styles.bottom, compact && styles.stacked]}>
        <View style={styles.count}>
          <Feather name="layers" size={16} color={palette.ink} accessible={false} />
          <Text style={[styles.quantity, { color: palette.ink }]}>{quantity}</Text>
        </View>
        <View style={styles.conversation} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <View style={[styles.bubble, styles.left, { backgroundColor: palette.accent }]}>
            <Text maxFontSizeMultiplier={1.15} style={styles.word}>{labels[0]}</Text>
          </View>
          <View style={[styles.bubble, styles.right, { borderBottomColor: palette.shadow }]}>
            <Text maxFontSizeMultiplier={1.15} style={[styles.word, { color: palette.ink }]}>{labels[1]}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export function TopicScreen({ onStart }: { onStart: (topic: Topic) => void }) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Reveal>
        <View style={styles.brand}>
          <View style={styles.logo} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <Feather name="book-open" size={22} color={colors.paper} accessible={false} />
          </View>
          <Text style={styles.name}>Grammar Gym</Text>
        </View>
        <Text accessibilityRole="header" style={styles.heading}>Serbian pronouns</Text>
        <Text style={styles.subtitle}>Choose a topic to practise.</Text>
        <View style={styles.cards}>
          {topics.map((topic, index) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              palette={palettes[index % palettes.length]}
              onPress={() => onStart(topic)}
            />
          ))}
        </View>
      </Reveal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 22, paddingBottom: 32, paddingHorizontal: 22 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 39 },
  logo: {
    width: 40, height: 40, borderRadius: 13, backgroundColor: colors.teal,
    alignItems: 'center', justifyContent: 'center',
  },
  name: { fontSize: 21, color: colors.text, fontWeight: '800', letterSpacing: -0.6, flexShrink: 1 },
  heading: { fontSize: 33, color: colors.text, fontWeight: '800', letterSpacing: -1.1 },
  subtitle: { marginTop: 8, color: colors.muted, fontSize: 17 },
  cards: { marginTop: 26, gap: 18 },
  card: { padding: 22, minHeight: 202, borderRadius: 26, justifyContent: 'space-between', gap: 12 },
  pressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  copy: { flex: 1, gap: 5 },
  title: { color: colors.text, fontWeight: '800', fontSize: 25, letterSpacing: -0.7 },
  description: { color: '#3E5259', fontSize: 16 },
  arrow: {
    backgroundColor: '#FFFFFFE6', width: 41, height: 41, borderRadius: 21,
    alignItems: 'center', justifyContent: 'center',
  },
  bottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  stacked: { flexDirection: 'column-reverse', gap: 12 },
  count: { flexDirection: 'row', alignItems: 'center', gap: 7, alignSelf: 'flex-end', paddingBottom: 2 },
  quantity: { fontSize: 14, fontWeight: '600', flexShrink: 1 },
  conversation: { flexDirection: 'row', height: 87, paddingRight: 4 },
  bubble: { minWidth: 77, minHeight: 56, borderRadius: 21, alignItems: 'center', justifyContent: 'center', padding: 9 },
  left: { alignSelf: 'flex-start', borderBottomLeftRadius: 4, transform: [{ rotate: '-9deg' }] },
  right: {
    backgroundColor: colors.paper, alignSelf: 'flex-end', marginLeft: -13, borderBottomRightRadius: 4,
    borderBottomWidth: 3, transform: [{ rotate: '8deg' }],
  },
  word: { fontWeight: '800', fontSize: 25, color: colors.paper, letterSpacing: -0.8 },
});
