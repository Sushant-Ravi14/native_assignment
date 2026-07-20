import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import CustomHeader from "@/components/CustomHeader";
import StudentDetailsModal from "@/components/StudentDetailsModal";

export default function ProfileScreen() {
  const [modalVisible, setModalVisible] = useState(false);

  const stats = [
    { label: "Completed Surveys", value: "24", icon: "checkmark-circle", color: "#22C55E" },
    { label: "Pending Reviews", value: "5", icon: "time", color: "#F59E0B" },
    { label: "Sites Inspected", value: "18", icon: "business", color: "#2E7D32" },
    { label: "Accuracy Score", value: "98.4%", icon: "speedometer", color: "#6366F1" },
  ];

  const assignedRegions = [
    { name: "North Commercial Zone", sites: 8, status: "Active" },
    { name: "Sector 4 Industrial Park", sites: 6, status: "Active" },
    { name: "University Campus Audit", sites: 4, status: "Completed" },
  ];

  const handleAction = (actionName) => {
    Alert.alert("Profile Action", `${actionName} requested successfully.`);
  };

  return (
    <View style={styles.container}>
      <CustomHeader
        title="Student Profile"
        subtitle="Assignment & Inspector Credentials"
        onOpenStudentModal={() => setModalVisible(true)}
      />

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 110 }} showsVerticalScrollIndicator={false}>
        {/* Profile Banner */}
        <View style={styles.bannerCard}>
          <View style={styles.avatarBox}>
            <Text style={styles.avatarInitials}>SR</Text>
          </View>
          <View style={styles.bannerInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.studentName} numberOfLines={1}>Sushant Ravi</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>Verified</Text>
              </View>
            </View>
            <Text style={styles.studentRole}>Field Inspector</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={14} color="#94A3B8" />
              <Text style={styles.studentLocation}>ID: TN/2024/101</Text>
            </View>
          </View>
        </View>

        {/* Quick Stats Grid */}
        <Text style={styles.sectionTitle}>Performance Stats</Text>
        <View style={styles.statsRow}>
          {stats.map((item, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statValue} numberOfLines={1}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Academic Details */}
        <Text style={styles.sectionTitle}>Academic Status</Text>
        <View style={styles.academicCard}>
          <View style={styles.academicRow}>
            <View style={styles.academicRowLeft}>
              <Ionicons name="book-outline" size={18} color="#94A3B8" />
              <Text style={styles.academicLabel}>Course</Text>
            </View>
            <Text style={styles.academicValue}>B.Tech CSE (8th Sem)</Text>
          </View>
          <View style={[styles.academicRow, { borderBottomWidth: 0 }]}>
            <View style={styles.academicRowLeft}>
              <Ionicons name="clipboard-outline" size={18} color="#94A3B8" />
              <Text style={styles.academicLabel}>Assignment</Text>
            </View>
            <Text style={styles.academicValue}>Smart Field Survey</Text>
          </View>
        </View>

        {/* Assigned Territories */}
        <Text style={styles.sectionTitle}>Assigned Territories</Text>
        {assignedRegions.map((region, idx) => (
          <View key={idx} style={styles.regionCard}>
            <View style={styles.regionHeader}>
              <View style={styles.regionIconBox}>
                <Ionicons name="map-outline" size={22} color="#4CAF50" />
              </View>
              <Text style={styles.regionName}>{region.name}</Text>
            </View>
            <Text style={styles.regionDetails}>{region.sites} Sites Allocated • Status: {region.status}</Text>
          </View>
        ))}

        {/* Account Actions */}
        <Text style={styles.sectionTitle}>Inspector Actions</Text>
        <View style={styles.actionSection}>
          <Pressable style={styles.actionRow} onPress={() => handleAction("View Academic Transcript")}>
            <View style={styles.actionRowLeft}>
              <Ionicons name="document-text-outline" size={20} color="#4CAF50" />
              <Text style={styles.actionText}>Assignment Specifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </Pressable>

          <Pressable style={styles.actionRow} onPress={() => handleAction("Export Survey Logs")}>
            <View style={styles.actionRowLeft}>
              <Ionicons name="download-outline" size={20} color="#4CAF50" />
              <Text style={styles.actionText}>Export Survey Logs</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </Pressable>

          <Pressable style={[styles.actionRow, { borderBottomWidth: 0 }]} onPress={() => setModalVisible(true)}>
            <View style={styles.actionRowLeft}>
              <Ionicons name="school-outline" size={20} color="#6366F1" />
              <Text style={styles.actionText}>Student Credentials</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </Pressable>
        </View>

        <View style={styles.versionBox}>
          <Text style={styles.versionText}>App Version 2.4.1 (Build 882)</Text>
        </View>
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
    paddingTop: 16,
  },
  bannerCard: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 20,
  },
  avatarBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    borderWidth: 2,
    borderColor: "#4CAF50",
  },
  avatarInitials: {
    fontSize: 22,
    fontWeight: "900",
    color: "#4CAF50",
  },
  bannerInfo: {
    flex: 1,
    flexShrink: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  studentName: {
    fontSize: 20,
    fontWeight: "900",
    color: "#F8FAFC",
    flexShrink: 1,
  },
  statusBadge: {
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusText: {
    color: "#4CAF50",
    fontSize: 11,
    fontWeight: "800",
  },
  studentRole: {
    color: "#94A3B8",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 3,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 6,
  },
  studentLocation: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "500",
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    width: "47%",
    minWidth: 130,
    backgroundColor: "#1E293B",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "900",
    color: "#F8FAFC",
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#94A3B8",
    marginTop: 4,
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#F8FAFC",
    marginBottom: 12,
    marginTop: 4,
  },
  academicCard: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 20,
  },
  academicRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },
  academicRowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  academicLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#94A3B8",
  },
  academicValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#F8FAFC",
    textAlign: "right",
    flex: 1,
    marginLeft: 12,
  },
  regionCard: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 24,
  },
  regionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  regionIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  regionName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#F8FAFC",
  },
  regionDetails: {
    fontSize: 13,
    color: "#94A3B8",
    lineHeight: 20,
  },
  actionSection: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 20,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },
  actionRowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  actionText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#F8FAFC",
  },
  versionBox: {
    alignItems: "center",
    marginTop: 10,
  },
  versionText: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "600",
  },
});
