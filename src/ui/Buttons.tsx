import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from './theme';

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: 'arrow-right' | 'rotate-ccw' | 'check';
};

export function PrimaryButton({ label, onPress, disabled = false, icon }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.primary, disabled && styles.disabled, pressed && styles.pressed]}
    >
      <Text style={[styles.label, disabled && styles.disabledLabel]}>{label}</Text>
      {icon && <Feather name={icon} size={20} color={disabled ? colors.muted : colors.paper} accessible={false} />}
    </Pressable>
  );
}

export function TextButton({ label, onPress }: Pick<ButtonProps, 'label' | 'onPress'>) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
    >
      <Text style={[styles.label, { color: colors.teal }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  primary: {
    minHeight: 56,
    padding: 14,
    borderRadius: 17,
    backgroundColor: colors.teal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  label: { fontSize: 17, fontWeight: '700', color: colors.paper, textAlign: 'center', flexShrink: 1 },
  disabled: { backgroundColor: '#E0E7E7' },
  disabledLabel: { color: colors.muted },
  pressed: { opacity: 0.8, transform: [{ scale: 0.985 }] },
  secondary: { minHeight: 48, paddingVertical: 12, justifyContent: 'center' },
});
