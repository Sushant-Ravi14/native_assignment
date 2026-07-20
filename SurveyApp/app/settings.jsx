import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Switch, Pressable, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import CustomHeader from "@/components/CustomHeader";
import StudentDetailsModal from "@/components/StudentDetailsModal";

export default function SettingsScreen() {
  const [offlineMode, setOfflineMode] = useState(false);
  const [highAccuracy, setHighAccuracy] = useState(true);
  const [hapticFeedback, setHapticFeedback] = useState(true);
  const [autoSaveDrafts, setAutoSaveDrafts] = useState(true);
  const [cloudSync, setCloudSync] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);

  const handleAction = (title, message) => {
    Alert.alert(title, message);
  };

  const handleReset = () => {
    Alert.alert(
      "Reset App Settings",
      "Are you sure you want to reset all survey preferences and cache to default?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            setOfflineMode(false);
            setHighAccuracy(true);
            setHapticFeedback(true);
            setAutoSaveDrafts(true);
            setCloudSync(true);
            Alert.alert("Success", "All settings have been restored to defaults.");
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <CustomHeader
        title="App Settings"
        subtitle="Configuration & Preferences"
        onOpenStudentModal={() => setModalVisible(true)}
      />

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        {/* Survey & Field Preferences */}
        <Text style={styles.sectionHeader}>Survey & Field Configuration</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconBox, { backgroundColor: "rgba(46, 125, 50, 0.1)" }]}>
                <Ionicons name="cloud-offline-outline" size={20} color="#2E7D32" />
              </View>
              <View>
                <Text style={styles.rowTitle}>Offline Survey Mode</Text>
                <Text style={styles.rowSubtitle}>Save surveys locally when no internet</Text>
              </View>
            </View>
            <Switch
              value={offlineMode}
              onValueChange={setOfflineMode}
              trackColor={{ false: "#334155", true: "#4CAF50" }}
              thumbColor={offlineMode ? "#FFFFFF" : "#94A3B8"}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconBox, { backgroundColor: "rgba(34, 197, 94, 0.1)" }]}>
                <Ionicons name="location-outline" size={20} color="#22C55E" />
              </View>
              <View>
                <Text style={styles.rowTitle}>High Accuracy Location</Text>
                <Text style={styles.rowSubtitle}>Use GPS Best Accuracy for site coordinates</Text>
              </View>
            </View>
            <Switch
              value={highAccuracy}
              onValueChange={setHighAccuracy}
              trackColor={{ false: "#334155", true: "#22C55E" }}
              thumbColor={highAccuracy ? "#FFFFFF" : "#94A3B8"}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconBox, { backgroundColor: "rgba(245, 158, 11, 0.1)" }]}>
                <Ionicons name="save-outline" size={20} color="#F59E0B" />
              </View>
              <View>
                <Text style={styles.rowTitle}>Auto-Save Form Drafts</Text>
                <Text style={styles.rowSubtitle}>Automatically save incomplete surveys</Text>
              </View>
            </View>
            <Switch
              value={autoSaveDrafts}
              onValueChange={setAutoSaveDrafts}
              trackColor={{ false: "#334155", true: "#F59E0B" }}
              thumbColor={autoSaveDrafts ? "#FFFFFF" : "#94A3B8"}
            />
          </View>
        </View>

        {/* System & Hardware */}
        <Text style={styles.sectionHeader}>System & Experience</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconBox, { backgroundColor: "rgba(99, 102, 241, 0.1)" }]}>
                <Ionicons name="phone-portrait-outline" size={20} color="#6366F1" />
              </View>
              <View>
                <Text style={styles.rowTitle}>Haptic Touch Feedback</Text>
                <Text style={styles.rowSubtitle}>Vibrate on button taps & photo capture</Text>
              </View>
            </View>
            <Switch
              value={hapticFeedback}
              onValueChange={setHapticFeedback}
              trackColor={{ false: "#334155", true: "#6366F1" }}
              thumbColor={hapticFeedback ? "#FFFFFF" : "#94A3B8"}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconBox, { backgroundColor: "rgba(46, 125, 50, 0.1)" }]}>
                <Ionicons name="sync-outline" size={20} color="#2E7D32" />
              </View>
              <View>
                <Text style={styles.rowTitle}>Background Cloud Sync</Text>
                <Text style={styles.rowSubtitle}>Sync surveys & clipboard notes automatically</Text>
              </View>
            </View>
            <Switch
              value={cloudSync}
              onValueChange={setCloudSync}
              trackColor={{ false: "#334155", true: "#4CAF50" }}
              thumbColor={cloudSync ? "#FFFFFF" : "#94A3B8"}
            />
          </View>
        </View>

        {/* Storage & Data Management */}
        <Text style={styles.sectionHeader}>Data & Storage Management</Text>
        <View style={styles.card}>
          <Pressable
            style={styles.actionRow}
            onPress={() => handleAction("Cache Cleared", "Temporary photo cache and clipboard history freed (14.2 MB).")}
          >
            <View style={styles.rowLeft}>
              <Ionicons name="trash-bin-outline" size={20} color="#EF4444" />
              <Text style={styles.actionText}>Clear Temporary Cache</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </Pressable>

          <View style={styles.divider} />

          <Pressable
            style={styles.actionRow}
            onPress={() => handleAction("Export Data", "All dummy survey entries prepared for CSV download.")}
          >
            <View style={styles.rowLeft}>
              <Ionicons name="share-outline" size={20} color="#2E7D32" />
              <Text style={styles.actionText}>Backup Survey Database</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </Pressable>

          <View style={styles.divider} />

          <Pressable style={styles.actionRow} onPress={handleReset}>
            <View style={styles.rowLeft}>
              <Ionicons name="refresh-circle-outline" size={22} color="#F59E0B" />
              <Text style={[styles.actionText, { color: "#F59E0B" }]}>Reset All Preferences</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </Pressable>
        </View>

        {/* About Card */}
        {/* <Text style={styles.sectionHeader}>About Application</Text> */}
        {/* <View style={styles.aboutCard}>
          <View style={styles.aboutHeader}>
            <Ionicons name="code-slash" size={26} color="#2E7D32" />
            <Text style={styles.aboutTitle}>Smart Field Survey & Inspection App</Text>
          </View>
          <Text style={styles.aboutText}>
            Build using Expo Router Drawer & Bottom Tabs with full access to native APIs (Camera, Location, Contacts, & Clipboard).
          </Text>
          <View style={styles.badgesRow}>
            <View style={styles.versionChip}>
              <Text style={styles.versionText}>SDK 54.0.35</Text>
            </View>
            <View style={styles.versionChip}>
              <Text style={styles.versionText}>RN 0.81.5</Text>
            </View>
            <View style={styles.versionChip}>
              <Text style={styles.versionText}>Router v6.0</Text>
            </View>
          </View>
        </View> */}
      </ScrollView>

      <StudentDetailsModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  sectionHeader: {
    color: "#F8FAFC",
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 24,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  rowTitle: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "700",
  },
  rowSubtitle: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: "#334155",
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  actionText: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 14,
  },
  aboutCard: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 20,
  },
  aboutHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  aboutTitle: {
    color: "#F8FAFC",
    fontSize: 18,
    fontWeight: "800",
    flex: 1,
  },
  aboutText: {
    color: "#94A3B8",
    fontSize: 13,
    lineHeight: 20,
  },
  badgesRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
  },
  versionChip: {
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#334155",
  },
  versionText: {
    color: "#4CAF50",
    fontSize: 12,
    fontWeight: "800",
  },
});
