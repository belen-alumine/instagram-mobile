import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { SessionProvider, useSession } from "../src/contexts/sessionContext.jsx";
import { ToastProvider } from '../src/contexts/toastContext.jsx';

export const unstable_settings = {
  anchor: '(tabs)',
};

const Routes = () => {
  const { user } = useSession();
  const isLoggedIn = !!user;
  
  return (
    <Stack>
      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(user)/(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(user)/posts/[postId]" />
        <Stack.Screen name="(user)/posts/DeleteModal" />
        <Stack.Screen name="(user)/posts/edit/[editPost]"/>
        <Stack.Screen name="(user)/users/[userId]/Profile" />
      </Stack.Protected>

      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="(notuser)/LoginScreen" options={{ headerShown: false }} />
        <Stack.Screen name="(notuser)/RegisterScreen" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SessionProvider>
        <ToastProvider>
          <Routes />
          <StatusBar style="auto" />
        </ToastProvider>
      </SessionProvider>
    </SafeAreaProvider>
  );
}


