import { useCallback, useEffect, useReducer } from 'react';
import { Alert, BackHandler } from 'react-native';
import { ExerciseScreen } from './ExerciseScreen';
import { ResultsScreen } from './ResultsScreen';
import { getScore, sessionReducer, startSession } from './session';
import type { Topic } from './types';

type Props = { topic: Topic; onExit: () => void };

export function Practice({ topic, onExit }: Props) {
  const [session, dispatch] = useReducer(sessionReducer, topic, startSession);
  const hasProgress = session.phase !== 'complete' &&
    (session.answers.length > 0 || session.selection !== null);

  const requestExit = useCallback(() => {
    if (!hasProgress) {
      onExit();
      return;
    }
    Alert.alert('Leave practice?', 'Your progress in this session will be lost.', [
      { text: 'Keep practising', style: 'cancel' },
      { text: 'Leave', style: 'destructive', onPress: onExit },
    ]);
  }, [hasProgress, onExit]);

  useEffect(() => {
    const back = BackHandler.addEventListener('hardwareBackPress', () => {
      requestExit();
      return true;
    });
    return () => back.remove();
  }, [requestExit]);

  if (session.phase === 'complete') {
    return (
      <ResultsScreen
        topic={topic}
        score={getScore(session)}
        onRetry={() => dispatch({ type: 'retry' })}
        onExit={onExit}
      />
    );
  }

  return <ExerciseScreen session={session} dispatch={dispatch} onExit={requestExit} />;
}
