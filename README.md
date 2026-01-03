# Number Picker Game

A cross-platform mobile game built with React Native and Expo that lets you guess a number between 1-10. You have 3 attempts to guess the correct number!

## Features

- 🎮 Simple and intuitive number guessing game
- 📱 Works on both iOS and Android
- 🎯 3 attempts to guess the correct number
- 🎉 Win/lose feedback with alerts
- 🔄 Easy game reset functionality
- 🎨 Modern and beautiful UI

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

## Project Information

- **Expo SDK**: 54.0.0
- **React Native**: 0.76.5
- **React**: 18.3.1

## Installation

1. Install dependencies:
```bash
npm install
```

or

```bash
yarn install
```

## Running the App

### Running on Expo Go (Recommended for Testing)

Expo Go is the easiest way to test your app on a physical device without setting up simulators or emulators.

#### Step 1: Install Expo Go on Your Phone

- **iOS**: Download [Expo Go](https://apps.apple.com/app/expo-go/id982107779) from the App Store
- **Android**: Download [Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent) from the Google Play Store

#### Step 2: Install Expo CLI (if not already installed)

```bash
npm install -g expo-cli
```

or

```bash
npm install -g @expo/cli
```

#### Step 3: Start the Development Server

In your project directory, run:

```bash
npm start
```

or

```bash
yarn start
```

This will:
- Start the Expo development server
- Open a browser window with a QR code
- Display a terminal interface with options

#### Step 4: Connect Your Phone

**For iOS:**
1. Make sure your iPhone and computer are on the same Wi-Fi network
2. Open the Camera app on your iPhone
3. Point it at the QR code displayed in the terminal or browser
4. Tap the notification that appears to open in Expo Go

**For Android:**
1. Make sure your Android device and computer are on the same Wi-Fi network
2. Open the Expo Go app on your Android device
3. Tap "Scan QR code" and scan the QR code from the terminal or browser
4. The app will load automatically

**Alternative: Using Expo Go directly:**
- Open the Expo Go app
- Tap "Enter URL manually" if you see the option
- Enter the URL shown in the terminal (usually something like `exp://192.168.x.x:8081`)

#### Troubleshooting

- **Can't connect?** Make sure both devices are on the same Wi-Fi network
- **QR code not working?** Try typing the URL manually in Expo Go
- **Connection timeout?** Check your firewall settings or try using tunnel mode:
  ```bash
  npm start -- --tunnel
  ```

### Run on iOS Simulator:
```bash
npm run ios
```

or

```bash
yarn ios
```

### Run on Android Emulator:
```bash
npm run android
```

or

```bash
yarn android
```

### Run on Web:
```bash
npm run web
```

or

```bash
yarn web
```

## How to Play

1. The app generates a random number between 1 and 10
2. Tap on any number button to make your guess
3. You have 3 attempts to guess the correct number
4. If you guess correctly, you'll see a "You won!" message
5. If you use all 3 attempts without guessing correctly, you'll see "Sorry, better luck next time"
6. Tap "New Game" to start a fresh game

## Game Rules

- You can only guess each number once per game
- You have exactly 3 attempts
- The target number is randomly generated at the start of each game
- Guessed numbers are visually marked

## Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

Or use [EAS Build](https://docs.expo.dev/build/introduction/) for a more modern build process:
```bash
npm install -g eas-cli
eas build --platform ios
eas build --platform android
```

## Technologies Used

- React Native
- Expo
- React Hooks (useState, useEffect)

## License

MIT

