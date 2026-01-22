import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screen/HomeScreen';
import PreviewScreen from './src/screen/PreviewScreen/PreviewScreen';
import { StatusBar } from 'react-native';
import { SafeAreaProvider} from 'react-native-safe-area-context';


const Stack = createNativeStackNavigator(); // intializes stack navigator


export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="white"
          translucent={true}
        />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen
            name="Preview"
            component={PreviewScreen}
            options={{
              animation: 'fade',
              presentation: 'transparentModal'
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}