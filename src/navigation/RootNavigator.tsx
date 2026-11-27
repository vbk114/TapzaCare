
import React from "react";

import {
  NavigationContainer,
  DefaultTheme,
  NavigatorScreenParams,
} from "@react-navigation/native";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Ionicons } from "@expo/vector-icons";

import { HomeScreen } from "../screens/HomeScreen";
import { BookingScreen } from "../screens/BookingScreen";
import { PrescriptionsScreen } from "../screens/PrescriptionsScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { PrescriptionDetailScreen } from "../screens/PrescriptionDetailScreen";

import { useApp } from "../state/AppContext";

// Bottom Tab Navigation Types
export type TabParamList = {
  Home: undefined;
  Bookings: undefined;
  Prescriptions: undefined;
  Profile: undefined;
};

// Root Stack Navigation Types
export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;

  Booking: {
    doctorId?: string;
  } | undefined;

  PrescriptionDetail: {
    prescriptionId: string;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const Tab = createBottomTabNavigator<TabParamList>();

function Tabs() {
  const { tokens } = useApp();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: tokens.primary,
        tabBarInactiveTintColor: tokens.textSecondary,

        tabBarStyle: {
          height: 66,
          paddingBottom: 8,
          paddingTop: 7,
          backgroundColor: tokens.surface,
          borderTopColor: tokens.secondary,
        },

        tabBarIcon: ({ color, size }) => {
          const map: Record<string, any> = {
            Home: "home-outline",
            Bookings: "calendar-outline",
            Prescriptions: "document-text-outline",
            Profile: "person-outline",
          };

          return (
            <Ionicons
              name={map[route.name] ?? "ellipse"}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />

      <Tab.Screen name="Bookings" component={BookingScreen} />

      <Tab.Screen
        name="Prescriptions"
        component={PrescriptionsScreen}
      />

      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  const { tokens } = useApp();

  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: tokens.background,
          card: tokens.surface,
          text: tokens.textPrimary,
          border: tokens.secondary,
          primary: tokens.primary,
        },
      }}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={Tabs} />

        <Stack.Screen name="Booking" component={BookingScreen} />

        <Stack.Screen
          name="PrescriptionDetail"
          component={PrescriptionDetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
