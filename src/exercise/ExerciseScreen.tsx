import Feather from '@expo/vector-icons/Feather';
import { useEffect, useRef, useState, type ComponentRef, type Dispatch } from 'react';
import { AccessibilityInfo, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../ui/Buttons';
import { Reveal } from '../ui/Motion';
import { colors } from '../ui/theme';
import { AnswerOption } from './AnswerOption';
import { FeedbackPanel } from './FeedbackPanel';
import { ProgressBar } from './ProgressBar';
import { QuestionCard } from './QuestionCard';
import type { Action, Session } from './session';

type Props = {
  session: Exclude<Session, { phase: 'complete' }>;
  dispatch: Dispatch<Action>;
  onExit: () => void;
};

function ContinueButton({ last, onPress }: { last: boolean; onPress: () => void }) {
  // This replaces Check answer in the same position. Guard against a double tap.
  const [locked, setLocked] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLocked(false), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <PrimaryButton
      label={last ? 'See results' : 'Continue'}
      icon="arrow-right"
      disabled={locked}
      onPress={onPress}
    />
  );
}

export function ExerciseScreen({ session, dispatch, onExit }: Props) {
  const { topic, answers, selection, phase } = session;
  const index = answers.length;
  const question = topic.questions[index];
  const reviewing = phase === 'reviewing';
  const correct = selection === question.correctId;
  const solution = topic.options.find(option => option.id === question.correctId);
  const word = question.prompt.language === 'sr' ? solution?.label : solution?.meaning;
  const last = index === topic.questions.length - 1;
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const heading = useRef<ComponentRef<typeof Text>>(null);
  const feedback = useRef<ComponentRef<typeof View>>(null);

  function revealFeedback() {
    if (!scroll.current || !feedback.current) return;

    // Measure after the scroll view has laid out the longer answer.
    const viewport = scroll.current.getBoundingClientRect();
    const panel = feedback.current.getBoundingClientRect();
    const distance = Math.min(panel.bottom - viewport.bottom, panel.top - viewport.top);
    if (distance > 0) {
      scroll.current.scrollTo({ y: scroll.current.scrollTop + distance, animated: false });
    }
  }

  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
    if (heading.current) AccessibilityInfo.sendAccessibilityEvent(heading.current, 'focus');
  }, [index]);

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Pressable
          accessibilityLabel="Exit practice"
          accessibilityRole="button"
          onPress={onExit}
          style={({ pressed }) => [styles.exit, pressed && styles.pressed]}
        >
          <Feather name="x" size={25} color={colors.muted} accessible={false} />
        </Pressable>
        <Text style={styles.title}>{topic.title}</Text>
      </View>
      <ProgressBar current={index + 1} total={topic.questions.length} />
      <ScrollView ref={scroll} contentContainerStyle={styles.body}>
        <Reveal key={question.id}>
          <Text
            ref={heading}
            accessibilityRole="header"
            accessibilityLabel={`Question ${index + 1} of ${topic.questions.length}. ${topic.instruction}`}
            style={styles.instruction}
          >
            {topic.instruction}
          </Text>
          <QuestionCard
            question={question}
            word={reviewing ? word : undefined}
            hint={index === 0 && !reviewing ? topic.options : undefined}
          />
          <View accessibilityRole="radiogroup" style={styles.options}>
            {topic.options.map(option => (
              <AnswerOption
                key={option.id}
                label={option.label}
                selected={option.id === selection}
                correct={option.id === question.correctId}
                reviewing={reviewing}
                onSelect={() => dispatch({ type: 'select', id: option.id })}
              />
            ))}
          </View>
          {reviewing && (
            <View ref={feedback} collapsable={false} onLayout={revealFeedback}>
              <FeedbackPanel
                correct={correct}
                message={correct ? question.explanation : question.correction}
                sentence={word ? `${word} ${question.prompt.ending}` : ''}
              />
            </View>
          )}
        </Reveal>
      </ScrollView>
      <View style={styles.footer}>
        {reviewing ? (
          <ContinueButton last={last} onPress={() => dispatch({ type: 'continue' })} />
        ) : (
          <PrimaryButton
            label="Check answer"
            disabled={selection === null}
            onPress={() => dispatch({ type: 'check' })}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, paddingHorizontal: 22 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 6 },
  exit: { width: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center', marginLeft: -12 },
  pressed: { opacity: 0.6 },
  title: { flex: 1, textAlign: 'center', marginRight: 36, fontSize: 19, fontWeight: '700', color: colors.text },
  body: { paddingTop: 21, paddingBottom: 12 },
  instruction: { fontSize: 25, letterSpacing: -0.65, fontWeight: '800', color: colors.text, marginBottom: 18 },
  options: { marginTop: 22, gap: 12 },
  footer: { paddingTop: 12, paddingBottom: 16 },
});
