# Grammar Gym

A short Serbian pronoun practice app built with Expo SDK 58, React Native and TypeScript.

* **He or she?** Complete three Serbian sentences with *on* or *ona*.
* **We or you?** Choose *mi* or *vi* in four situations. The last two keep the same people and change who is speaking.

## Setup

Use Node.js 22.22.1 (`.nvmrc`), npm and Expo Go for SDK 58. From the project root, run `nvm use` if you use nvm, then start Metro.

```sh
npm ci
npx expo start --localhost --go --port 8081 --max-workers 2
```

Leave Metro running. Use a second terminal for the platform commands below.

### iOS

On macOS, boot one iPhone simulator in Xcode with Expo Go installed. Tested with Expo Go 58.0.9.

```sh
xcrun simctl openurl booted exp://127.0.0.1:8081
```

### Android

Start an Android Studio emulator with Expo Go installed. Make sure Android SDK platform-tools is on your PATH and `adb devices` lists one connected emulator. Tested with Expo Go 58.0.7.

```sh
adb reverse tcp:8081 tcp:8081
adb shell am start -a android.intent.action.VIEW -d exp://127.0.0.1:8081 host.exp.exponent
```

## Verification

`npm test` passed all 11 content and session tests. `npx tsc --noEmit` passed.

Both topics were completed on both platforms. Checks covered correct and incorrect feedback and repeated taps in each topic. In *He or she?*, additional checks covered changing a selection, cancelling and confirming an exit, and retrying after scoring zero. Scores matched the answers in zero, partial and perfect runs.

| Device | Additional checks |
| --- | --- |
| iPhone 16 simulator, iOS 18.6 | All four group corrections appeared automatically with Dynamic Type set to Accessibility Medium. |
| Pixel 4 emulator, Android 13 | Hardware Back prompted before discarding progress. Enlarged text exposed the scrolling issue below. |

## Known limitations

* At 155% Android font size, the explanation sometimes opens below the visible area. Swipe up to read it.
* Testing covered Expo Go on virtual devices. Physical devices, standalone builds and spoken VoiceOver and TalkBack output remain unverified.

## Technical decisions

Typed local content keeps the prompts and explanations together. To add a two-choice topic, create a file in `src/exercise/content/` and register it in `topics.ts`. Both topics share the same screens and tests.

A React reducer locks submitted answers and derives the score from completed responses. Progress lives in memory and resets on retry or app restart.

See the [decision record](DECISIONS.md) for the learning goal, alternatives, use of AI and next steps.
