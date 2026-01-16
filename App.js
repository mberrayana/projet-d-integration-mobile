// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

// Import screens
import SplashScreen from './screen/SplashScreen';
import LoginScreen from './screen/LoginScreen';
import RegisterScreen from './screen/RegisterScreen';
import HomeScreen from './screen/HomeScreen';
import ProfileScreen from './screen/ProfileScreen';
import SettingsScreen from './screen/SettingsScreen';
import DetailsScreen from './screen/DetailsScreen';
import ListScreen from './screen/ListScreen';
import CreateScreen from './screen/CreateScreen';
import EditScreen from './screen/EditScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <NavigationContainer>
          <Stack.Navigator 
            initialRouteName="Splash"
            screenOptions={{
              headerStyle: {
                backgroundColor: '#6200ee',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          >
            <Stack.Screen 
              name="Splash" 
              component={SplashScreen} 
              options={{ headerShown: false }}
            />
            <Stack.Screen 
              name="Login" 
              component={LoginScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen 
              name="Register" 
              component={RegisterScreen}
              options={{ title: 'Create Account' }}
            />
            <Stack.Screen 
              name="Home" 
              component={HomeScreen}
              options={{ headerLeft: () => null }}
            />
            <Stack.Screen 
              name="Profile" 
              component={ProfileScreen}
              options={{ title: 'My Profile' }}
            />
            <Stack.Screen 
              name="Settings" 
              component={SettingsScreen}
            />
            <Stack.Screen 
              name="List" 
              component={ListScreen}
              options={{ title: 'Items List' }}
            />
            <Stack.Screen 
              name="Details" 
              component={DetailsScreen}
            />
            <Stack.Screen 
              name="Create" 
              component={CreateScreen}
              options={{ title: 'Create New Item' }}
            />
            <Stack.Screen 
              name="Edit" 
              component={EditScreen}
              options={{ title: 'Edit Item' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </DataProvider>
    </AuthProvider>
  );
}