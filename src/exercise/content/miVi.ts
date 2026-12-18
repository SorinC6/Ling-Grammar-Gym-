import type { Topic } from '../types';

export const miVi = {
  id: 'mi-vi',
  title: 'We or you?',
  description: 'Talking about a group',
  instruction: 'Choose the Serbian pronoun',
  options: [
    { id: 'mi', label: 'Mi', meaning: 'We' },
    { id: 'vi', label: 'Vi', meaning: 'You' },
  ],
  questions: [
    {
      id: 'ana-and-me',
      context: 'Tell Tom about yourself and Ana.',
      prompt: { language: 'en', phrase: 'Ana i ja — Ana and I', ending: 'are on the same team.' },
      correctId: 'mi',
      explanation: 'Ana i ja means “Ana and I”. You’re on the team, so use Mi (“we”).',
      correction: 'Vi addresses a group. Ana i ja includes you, so use Mi (“we”).',
    },
    {
      id: 'you-and-tom',
      context: 'Speak directly to a friend and Tom about their team.',
      prompt: { language: 'en', phrase: 'ti i Tom — you and Tom', ending: 'are on the same team.' },
      correctId: 'vi',
      explanation: 'You’re speaking to both people. Vi means “you” here.',
      correction: 'Mi would include you. You’re speaking to your friend and Tom, so use Vi (“you”).',
    },
    {
      id: 'address-ana-meri',
      context: 'Ana and Meri are waiting. Tell them it’s their turn.',
      prompt: { language: 'en', ending: 'can go first.' },
      correctId: 'vi',
      explanation: 'You’re speaking directly to Ana and Meri. Vi addresses them both.',
      correction: 'Mi would include you. You’re giving Ana and Meri their turn, so use Vi (“you”).',
    },
    {
      id: 'as-ana',
      context: 'Now you’re Ana. Tell Tom that you and Meri can go first.',
      prompt: { language: 'en', ending: 'can go first.' },
      correctId: 'mi',
      explanation: 'You’re Ana this time. The group includes you and Meri, so use Mi (“we”).',
      correction: 'Vi addresses a group. You’re Ana now, and you’re going with Meri. Use Mi (“we”).',
    },
  ],
} satisfies Topic<'mi' | 'vi'>;
