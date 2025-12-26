import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Step1 from './src/screens/Step1PersonalInfo';
import Step2 from './src/screens/Step2SelectPlan';
import Step3 from './src/screens/Step3AddOns';
import { Provider } from 'react-redux';
import { store } from './src/store';
import Step4 from './src/screens/Step4Summary';

import { RootStackParamList } from './src/types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <Provider store={store}>
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Step1" component={Step1} />
        <Stack.Screen name="Step2" component={Step2} />
        <Stack.Screen name="Step3" component={Step3} />
        <Stack.Screen name="Step4" component={Step4} />
      </Stack.Navigator>
    </NavigationContainer>
  </Provider>
);
}
