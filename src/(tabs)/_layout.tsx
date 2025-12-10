import { Tabs } from 'expo-router';
import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';

import { Swatch } from '@/constants/design-tokens';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabNavigator() {
  const scheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Swatch[scheme ?? 'light'].tint,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Рейси',
          tabBarIcon: ({ color, size }) => <MaterialIcons size={size} name="route" color={color} />,
        }}
      />
      <Tabs.Screen
        name="warehouse"
        options={{
          title: 'Запаси',
          tabBarIcon: ({ color, size }) => <MaterialIcons size={size} name="inventory" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Кабінет',
          tabBarIcon: ({ color, size }) => <MaterialIcons size={size} name="person" color={color} />,
        }}
      />
    </Tabs>
  );
}
