// App.js
// Activity 6: Multi-Tab Application with Shared State
// Dacutanan, rhiza mae - BSIT 3A, Northwest Samar State University
//
// Structure:  AppProvider (global state)
//               -> NavigationContainer
//                    -> Bottom Tab Navigator (Studio, Settings)

import React, { useContext } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { AppProvider, AppContext, colors, serif } from './AppContext';
import StudioTab from './StudioTab';
import SettingsTab from './SettingsTab';

const Tab = createBottomTabNavigator();

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.paper },
};

function Tabs() {
  // The tab bar also reads the shared state: the Studio tab shows a badge
  // with the number of finished sheets.
  const { sheets } = useContext(AppContext);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.ink,
        tabBarInactiveTintColor: colors.softInk,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.rule,
        },
        tabBarLabelStyle: { fontFamily: serif, fontSize: 12 },
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={route.name === 'Studio' ? 'brush-outline' : 'settings-outline'}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Studio"
        component={StudioTab}
        options={{
          tabBarBadge: sheets > 0 ? sheets : undefined,
          tabBarBadgeStyle: { backgroundColor: colors.seal },
        }}
      />
      <Tab.Screen name="Settings" component={SettingsTab} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer theme={navTheme}>
        <Tabs />
      </NavigationContainer>
    </AppProvider>
  );
}
