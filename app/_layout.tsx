import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        {/* Solo dejamos mapeado el index explícito, las demás rutas se detectan solas */}
        <Stack.Screen name="index" />
      </Stack>
    </>
  );
}