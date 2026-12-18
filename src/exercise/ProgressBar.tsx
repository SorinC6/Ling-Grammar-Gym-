import { useContext, useEffect } from 'react';
import { Animated, StyleSheet, Text, View, useAnimatedValue } from 'react-native';
import { ReduceMotion } from '../ui/Motion';
import { colors } from '../ui/theme';

export function ProgressBar({ current, total }: { current: number; total: number }) {
  const reduced = useContext(ReduceMotion);
  const fraction = useAnimatedValue(current / total);
  useEffect(() => {
    const animation = Animated.timing(fraction, {
      toValue: current / total,
      duration: reduced ? 0 : 240,
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [current, total, reduced, fraction]);

  const width = fraction.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  return (
    <View style={styles.row}>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width }]} />
      </View>
      <Text style={styles.count} accessibilityLabel={`Question ${current} of ${total}`}>
        {current} / {total}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 15, marginTop: 8, marginBottom: 8 },
  track: { height: 8, backgroundColor: '#DFEAE8', borderRadius: 4, flex: 1 },
  fill: { backgroundColor: colors.teal, height: '100%', borderRadius: 4 },
  count: { fontWeight: '700', fontSize: 15, color: colors.muted, fontVariant: ['tabular-nums'] },
});
