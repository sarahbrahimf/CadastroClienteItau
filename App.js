import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Feather from 'react-native-vector-icons/Feather';

import Formulario from './src/components/Formulario';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: '#FF6F00', // laranja Itaú
          tabBarInactiveTintColor: '#002776', // azul marinho
          tabBarStyle: {
            backgroundColor: '#F2F2F2',
          },
        }}
      >
        <Tab.Screen
          name="Cadastro"
          component={Formulario}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Feather name="edit" color={color} size={size} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
