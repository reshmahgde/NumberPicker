# Upgrade to Expo SDK 54.0

This project has been upgraded to use Expo SDK 54.0. Follow these steps to complete the upgrade:

## Steps to Complete the Upgrade

1. **Delete node_modules and package-lock.json (or yarn.lock):**
   ```bash
   rm -rf node_modules
   rm package-lock.json  # or yarn.lock if using yarn
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Fix dependency versions to match SDK 54:**
   ```bash
   npx expo install --fix
   ```
   This command will automatically update all Expo-related packages to versions compatible with SDK 54.

4. **Clear Expo cache (optional but recommended):**
   ```bash
   npx expo start --clear
   ```

## What Changed

- **Expo**: Upgraded from ~49.0.0 to ~54.0.0
- **React Native**: Upgraded from 0.72.6 to 0.76.5
- **React**: Upgraded from 18.2.0 to 18.3.1
- **expo-status-bar**: Upgraded from ~1.6.0 to ~2.0.0
- **@babel/core**: Updated to ^7.25.0

## Verify the Upgrade

After completing the steps above, verify everything works:

```bash
npm start
```

Then test the app on Expo Go or a simulator to ensure everything functions correctly.

## Troubleshooting

If you encounter any issues:

1. **Clear all caches:**
   ```bash
   npm start -- --clear
   ```

2. **Reinstall dependencies:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npx expo install --fix
   ```

3. **Check for breaking changes:**
   Review the [Expo SDK 54 release notes](https://expo.dev/changelog/sdk-54) for any breaking changes that might affect your project.

