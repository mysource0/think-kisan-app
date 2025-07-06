import React from 'react';
import { View } from 'react-native';
import { Tabs } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Foundation from '@expo/vector-icons/Foundation';
import Colors from '../../constants/Colors';


function TabsLayout(props) {
    return (
        <Tabs
              screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.statusBarColor || '#001f3f', // ✅ match this
          borderTopWidth: 0,
          elevation: 5,
        },
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: '#0f0f0f',
      }}>
              <Tabs.Screen
        name="home"
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" size={size} color={color} />
          ),
        }}
      />
            <Tabs.Screen
        name="operations"
        options={{
          tabBarLabel: 'Operations',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="lightbulb-o" size={size} color={color} />
          ),
        }}
      />

            <Tabs.Screen
        name="download"
        options={{
          tabBarLabel: 'Downloads',
          tabBarIcon: ({ color, size }) => (
            <Foundation name="page-export-pdf" size={size} color={color} />
          ),
        }}
      />


            <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user-circle-o" size={size} color={color} />
          ),
        }}
      />



        </Tabs>
    );
}

export default TabsLayout;