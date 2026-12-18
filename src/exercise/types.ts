export type Pronoun<Id extends string = string> = {
  id: Id;
  label: string;
  meaning: string;
};

type Prompt =
  | { language: 'sr'; introduction: string; ending: string; translation: string }
  | { language: 'en'; phrase?: string; ending: string };

export type Question<Id extends string = string> = {
  id: string;
  context: string;
  prompt: Prompt;
  correctId: Id;
  explanation: string;
  correction: string;
};

export type Topic<Id extends string = string> = {
  id: string;
  title: string;
  description: string;
  instruction: string;
  options: readonly [Pronoun<Id>, Pronoun<Id>];
  questions: readonly [Question<Id>, ...Question<Id>[]];
};
