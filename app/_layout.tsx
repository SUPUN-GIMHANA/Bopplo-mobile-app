import { SafeAreaView } from 'react-native';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { store } from 'store/store';
import { useFonts, PlaywriteUSModern_400Regular } from '@expo-google-fonts/playwrite-us-modern';

export default function Layout() {
  const [fontsLoaded] = useFonts({
    'Playwrite-US-Modern': PlaywriteUSModern_400Regular,
  });
  if (!fontsLoaded) {
    return null; // or a loading indicator
  }
  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaView style={{ flex: 1 }}>
          <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }} />
        </SafeAreaView>
      </GestureHandlerRootView>
    </Provider>
  );
}