import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Practice } from './src/exercise/Practice';
import { TopicScreen } from './src/exercise/TopicScreen';
import type { Topic } from './src/exercise/types';
import { ReduceMotion, useReduceMotion } from './src/ui/Motion';
import { colors } from './src/ui/theme';

export default function App() {
  const [topic, setTopic] = useState<Topic | null>(null);
  const reduced = useReduceMotion();

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <ReduceMotion.Provider value={reduced}>
        <SafeAreaView style={styles.page}>
          <View style={styles.content}>
            {topic ? (
              <Practice topic={topic} onExit={() => setTopic(null)} />
            ) : (
              <TopicScreen onStart={setTopic} />
            )}
          </View>
        </SafeAreaView>
      </ReduceMotion.Provider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
});
