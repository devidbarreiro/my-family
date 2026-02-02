
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Welcome' }} />
      <Stack.Screen name="signup" options={{ title: 'Sign Up' }} />
      <Stack.Screen name="login" options={{ title: 'Login' }} />
      <Stack.Screen name="family" options={{ title: 'Family' }} />
      <Stack.Screen name="join-family" options={{ title: 'Join Family' }} />
      <Stack.Screen name="home" options={{ title: 'Home' }} />
      <Stack.Screen name="settings" options={{ title: 'Settings' }} />
    </Stack>
  );
}
