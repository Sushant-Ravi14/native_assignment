import React from "react";
import { Drawer } from "expo-router/drawer";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: "#0F172A" }}>
      <Drawer
        screenOptions={{
          headerShown: false,
          drawerStyle: {
            backgroundColor: "#1E293B",
            width: 280,
            borderRightWidth: 1,
            borderRightColor: "#334155",
          },
          drawerActiveTintColor: "#4CAF50",
          drawerInactiveTintColor: "#94A3B8",
          drawerActiveBackgroundColor: "rgba(46, 125, 50, 0.2)",
          drawerLabelStyle: {
            fontSize: 15,
            fontWeight: "700",
            marginLeft: -10,
          },
          drawerItemStyle: {
            borderRadius: 14,
            paddingHorizontal: 8,
            marginVertical: 3,
          },
        }}
      >
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerLabel: "Dashboard & Tabs",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="grid-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="survey"
          options={{
            drawerLabel: "Survey Preview",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="document-text-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="camera"
          options={{
            drawerLabel: "Site Camera",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="camera-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="contacts"
          options={{
            drawerLabel: "Field Contacts",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="people-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="location"
          options={{
            drawerLabel: "GPS Location",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="location-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="clipboard"
          options={{
            drawerLabel: "Clipboard Manager",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="clipboard-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="settings"
          options={{
            drawerLabel: "App Settings",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="settings-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="modal"
          options={{
            drawerItemStyle: { display: "none" },
          }}
        />
      </Drawer>
      <StatusBar style="light" />
    </GestureHandlerRootView>
  );
}
