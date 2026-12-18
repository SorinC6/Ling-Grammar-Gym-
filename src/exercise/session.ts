import type { Topic } from './types';

export type Session = {
  topic: Topic;
  // Only past questions go here. The current choice stays visible during review.
  answers: readonly string[];
} & (
  | { phase: 'answering'; selection: string | null }
  | { phase: 'reviewing'; selection: string }
  | { phase: 'complete' }
);

export type Action =
  | { type: 'select'; id: string }
  | { type: 'check' }
  | { type: 'continue' }
  | { type: 'retry' };

export function startSession(topic: Topic): Session {
  return { topic, answers: [], phase: 'answering', selection: null };
}

export function sessionReducer(state: Session, action: Action): Session {
  const { topic } = state;

  switch (action.type) {
    case 'select':
      if (state.phase !== 'answering' || !topic.options.some(option => option.id === action.id)) {
        return state;
      }
      return { ...state, selection: action.id };

    case 'check':
      if (state.phase !== 'answering' || state.selection === null) return state;
      return { ...state, phase: 'reviewing', selection: state.selection };

    case 'continue': {
      if (state.phase !== 'reviewing') return state;
      const answers = [...state.answers, state.selection];
      if (answers.length === topic.questions.length) {
        return { topic, answers, phase: 'complete' };
      }
      return { topic, answers, phase: 'answering', selection: null };
    }

    case 'retry':
      return state.phase === 'complete' ? startSession(topic) : state;
  }
}

export function getScore({ topic, answers }: Session): number {
  return answers.filter((id, index) => id === topic.questions[index].correctId).length;
}
