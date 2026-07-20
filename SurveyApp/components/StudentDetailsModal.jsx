import React from "react";
import { View, Text, StyleSheet, Modal, Pressable, ScrollView } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function StudentDetailsModal({ visible, onClose }) {
  const studentInfo = [
    { label: "Student Name", value: "Sushant Ravi", icon: "person-outline" },
    { label: "Enrollment ID", value: "TN/2024/101", icon: "id-card-outline" },
    { label: "Course / Semester", value: "B.Tech Computer Science (8th Semester)", icon: "school-outline" },
    { label: "Assignment Title", value: "Smart Field Survey & Inspection App", icon: "briefcase-outline" },
    { label: "Expo SDK Version", value: "SDK 54.0 (React Native 0.81.5)", icon: "code-slash-outline" },
    { label: "Assigned Region", value: "Zone A - Commercial & Educational Sites", icon: "location-outline" },
    { label: "Submission Date", value: "18 July 2026", icon: "calendar-outline" },
  ];

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.iconContainer}>
              <Ionicons name="school" size={28} color="#2E7D32" />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={styles.title}>Student Details</Text>
              <Text style={styles.subtitle}>React Native Mini Project Verification</Text>
            </View>
            <Pressable
              style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
              onPress={onClose}
            >
              <Ionicons name="close" size={22} color="#F8FAFC" />
            </Pressable>
          </View>

          <View style={styles.divider} />

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {studentInfo.map((item, index) => (
              <View key={index} style={styles.infoRow}>
                <View style={styles.itemIconBox}>
                  <Ionicons name={item.icon} size={20} color="#2E7D32" />
                </View>
                <View style={styles.itemDetails}>
                  <Text style={styles.itemLabel}>{item.label}</Text>
                  <Text style={styles.itemValue}>{item.value}</Text>
                </View>
              </View>
            ))}

            <View style={styles.badgeContainer}>
              <MaterialCommunityIcons name="check-decagram" size={20} color="#22C55E" />
              <Text style={styles.badgeText}>All 8 Modules Verified & Active</Text>
            </View>
          </ScrollView>

          <Pressable
            style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
            onPress={onClose}
          >
            <Text style={styles.actionButtonText}>Done & Return</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
    maxHeight: "85%",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "800",
  },
  subtitle: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 2,
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#334155",
    justifyContent: "center",
    alignItems: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  divider: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 18,
  },
  content: {
    maxHeight: 380,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F172A",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#334155",
  },
  itemIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#1E293B",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
    borderWidth: 1,
    borderColor: "#334155",
  },
  itemDetails: {
    flex: 1,
  },
  itemLabel: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  itemValue: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 2,
  },
  badgeContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(46, 125, 50, 0.18)",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#334155",
    marginTop: 6,
    marginBottom: 16,
    gap: 8,
  },
  badgeText: {
    color: "#86EFAC",
    fontSize: 14,
    fontWeight: "700",
  },
  actionButton: {
    backgroundColor: "#2E7D32",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
