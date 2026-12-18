import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../ui/theme';

type Props = {
  label: string;
  selected: boolean;
  reviewing: boolean;
  correct: boolean;
  onSelect: () => void;
};

export function AnswerOption({ label, selected, reviewing, correct, onSelect }: Props) {
  const showCorrect = reviewing && correct;
  const showError = reviewing && selected && !correct;
  const caption = showCorrect ? 'Correct answer' : showError ? 'Your answer' : undefined;

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={caption ? `${label}, ${caption}` : label}
      accessibilityState={{ checked: selected, disabled: reviewing }}
      disabled={reviewing}
      onPress={onSelect}
      style={({ pressed }) => [
        styles.option,
        selected && styles.selected,
        showCorrect && styles.correct,
        showError && styles.error,
        pressed && styles.pressed,
      ]}
    >
      {showCorrect || showError ? (
        <Feather
          accessible={false}
          name={showCorrect ? 'check-circle' : 'x-circle'}
          color={showCorrect ? colors.success : colors.error}
          size={23}
        />
      ) : (
        <View style={[styles.radio, selected && styles.checked]} />
      )}
      <Text style={styles.label}>{label}</Text>
      {caption && <Text style={[styles.caption, showError && styles.errorText]}>{caption}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    paddingHorizontal: 18, paddingVertical: 15, minHeight: 62, flexDirection: 'row',
    alignItems: 'center', gap: 13, borderRadius: 17, backgroundColor: colors.paper,
    borderWidth: 2, borderColor: colors.line,
  },
  selected: { borderColor: colors.teal, backgroundColor: colors.mint },
  pressed: { opacity: 0.75 },
  correct: { backgroundColor: colors.successTint, borderColor: colors.success },
  error: { backgroundColor: colors.errorTint, borderColor: colors.error },
  label: { fontSize: 19, fontWeight: '700', color: colors.text },
  caption: { marginLeft: 'auto', color: colors.success, fontWeight: '600', fontSize: 14, flexShrink: 1 },
  errorText: { color: colors.error },
  radio: { width: 23, height: 23, borderRadius: 12, borderWidth: 2, borderColor: '#849799' },
  checked: { borderWidth: 7, borderColor: colors.teal },
});
