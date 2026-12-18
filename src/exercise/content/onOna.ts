import type { Topic } from '../types';

export const onOna = {
  id: 'on-ona',
  title: 'He or she?',
  description: 'Talking about someone',
  instruction: 'Complete the sentence',
  options: [
    { id: 'on', label: 'On', meaning: 'He' },
    { id: 'ona', label: 'Ona', meaning: 'She' },
  ],
  questions: [
    {
      id: 'ana-friend',
      context: 'Ana is a woman.',
      prompt: {
        language: 'sr',
        introduction: 'Ovo je Ana.',
        ending: 'je moja prijateljica.',
        translation: 'This is Ana. She is my friend.',
      },
      correctId: 'ona',
      explanation: 'You’re talking about Ana. Ona means “she”.',
      correction: 'On means “he”. Ana is a woman, so use Ona (“she”).',
    },
    {
      id: 'tom-teacher',
      context: 'Tom is a man.',
      prompt: {
        language: 'sr',
        introduction: 'Ovo je Tom.',
        ending: 'je učitelj.',
        translation: 'This is Tom. He is a teacher.',
      },
      correctId: 'on',
      explanation: 'You’re talking about Tom. On means “he”.',
      correction: 'Ona means “she”. Tom is a man, so use On (“he”).',
    },
    {
      id: 'meri-teacher',
      context: 'Meri is a woman. Tell Tom what Meri does.',
      prompt: {
        language: 'sr',
        introduction: 'Ovo je Meri.',
        ending: 'je učiteljica.',
        translation: 'This is Meri. She is a teacher.',
      },
      correctId: 'ona',
      explanation: 'Meri is a woman, so use Ona (“she”) to describe Meri’s job.',
      correction: 'Tom is listening. You’re talking about Meri, so use Ona (“she”).',
    },
  ],
} satisfies Topic<'on' | 'ona'>;
