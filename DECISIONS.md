# Decision record

## Time spent

I estimate about 2½ hours through the first draft. I spent roughly 27 minutes planning, 8 setting up Expo, 28 building and reviewing, 14 testing on both platforms and 6 on GitHub, the README and this draft. I didn’t time the rest separately. It included an unsuccessful recording attempt, an agent stall and troubleshooting screenshots.

## 1. Learning goal

I wanted a beginner who had just read the note to choose a Serbian pronoun in a new sentence. I started with *on* and *ona* to keep the first choice simple. Then I kept the same two people and changed the speaker. Addressing Ana and Meri calls for *vi*. Speaking as Ana about the pair calls for *mi*.

## 2. Other options

I considered asking learners to spot errors. With two choices, spotting a mistake gives away the answer. I chose sentence completion with immediate explanations. The second topic adds variety while keeping the controls familiar.

Typed local content and a shared reducer let me reuse the scoring logic. Fixed question order makes retries easy to memorise.

## 3. Working with AI

I used Codex to compare beginner exercises, identify where learners might guess, implement the app and check edge cases like double taps and restarting after a zero score. I questioned the difficulty, tried the simulator myself and flagged screenshots showing only the launch screen. All 11 automated tests passed, but exercise screenshots revealed offscreen feedback at 155% Android text size.

## 4. Another two hours

I’d fix Android scrolling first so beginners see why they were wrong. Then I’d watch beginners retry with fresh examples to distinguish understanding from memorisation. With time left, I’d check spoken feedback using VoiceOver and TalkBack.
