import React from "react";
import { View, Text, StyleSheet, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";

export default function CustomHeader({ title = "SmartSurvey", subtitle = "Field & Inspection", onOpenStudentModal }) {
  const navigation = useNavigation();

  const handleOpenDrawer = () => {
    if (navigation && typeof navigation.openDrawer === "function") {
      navigation.openDrawer();
    } else {
      console.log("Drawer navigation not available");
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Row */}
      <View style={styles.topRow}>
        <View style={styles.leftSection}>
          <Pressable
            style={({ pressed }) => [styles.menuButton, pressed && styles.pressed]}
            onPress={handleOpenDrawer}
            accessibilityLabel="Open Drawer Menu"
          >
            <Ionicons name="menu-outline" size={24} color="#F8FAFC" />
          </Pressable>
          <View>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.userName}>Sushant Ravi</Text>
          </View>
        </View>

        <View style={styles.rightSection}>
          <View style={styles.appTitleBox}>
            <Text style={styles.appTitle}>Smart Field Survey</Text>
            <Text style={styles.appSubtitle}>& Inspection App</Text>
          </View>
          <View style={styles.logoBox}>
            <Ionicons name="clipboard-outline" size={22} color="#2E7D32" />
          </View>
        </View>
      </View>

      {/* User Info Chips */}
      <View style={styles.chipRow}>
        <View style={styles.chip}>
          <Ionicons name="person-outline" size={14} color="#2E7D32" />
          <Text style={styles.chipText}>Surveyor</Text>
        </View>
        <View style={styles.chip}>
          <Ionicons name="id-card-outline" size={14} color="#2E7D32" />
          <Text style={styles.chipText}>TN/2024/101</Text>
        </View>
        <View style={styles.chip}>
          <Ionicons name="location-outline" size={14} color="#2E7D32" />
          <Text style={styles.chipText}>Sr. Oilseed Engineer</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1E293B",
    paddingHorizontal: 18,
    paddingTop: Platform.OS === "ios" ? 54 : 44,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#334155",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
  welcomeText: {
    fontSize: 12,
    color: "#94A3B8",
    fontWeight: "500",
  },
  userName: {
    fontSize: 17,
    fontWeight: "800",
    color: "#F8FAFC",
    marginTop: 1,
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  appTitleBox: {
    alignItems: "flex-end",
  },
  appTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4CAF50",
  },
  appSubtitle: {
    fontSize: 10,
    fontWeight: "600",
    color: "#94A3B8",
  },
  logoBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  chipRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(46, 125, 50, 0.18)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 5,
    borderWidth: 1,
    borderColor: "#334155",
  },
  chipText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#86EFAC",
  },
});
