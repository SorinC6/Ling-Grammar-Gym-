import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { AccessibilityInfo, Animated, useAnimatedValue } from 'react-native';

export const ReduceMotion = createContext(true);

export function useReduceMotion() {
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => subscription.remove();
  }, []);

  return reduced;
}

export function Reveal({ children }: PropsWithChildren) {
  const reduced = useContext(ReduceMotion);
  const progress = useAnimatedValue(reduced ? 1 : 0);

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: reduced ? 0 : 200,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [progress, reduced]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [7, 0] });
  return (
    <Animated.View style={{ opacity: progress, transform: [{ translateY }] }}>
      {children}
    </Animated.View>
  );
}
