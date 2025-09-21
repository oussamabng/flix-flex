import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { store } from '@/store';
import '../global.css';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <StatusBar />
      <Stack
        screenOptions={{
          title: '',
          headerStyle: { backgroundColor: '#121212' },
        }}
      />
    </Provider>
  );
}
