import { Stack } from "expo-router";
import "../../global.css";

import { ClerkProvider } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { Provider } from "react-redux";
import {store} from "../../store/store"
import Toast from 'react-native-toast-message';

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!

if (!publishableKey) {
  throw new Error('Add your Clerk Publishable Key to the .env file')
}

export default function RootLayout() {
  return (
    <Provider store={store} >
      <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
         <Toast />
       
        <Stack screenOptions={{ headerShown: false }} />
      </ClerkProvider>
    </Provider>
  )
}