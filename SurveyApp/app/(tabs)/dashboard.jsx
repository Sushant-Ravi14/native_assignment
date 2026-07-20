import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Svg, { Circle } from "react-native-svg";
import CustomHeader from "@/components/CustomHeader";
import QuickActionCard from "@/components/QuickActionCard";
import SurveySummaryCard from "@/components/SurveySummaryCard";
import StudentDetailsModal from "@/components/StudentDetailsModal";

const RECENT_SURVEYS = [
  {
    id: "1",
    siteName: "Total Water Source Inspection",
    clientName: "Aditya Sharma",
    status: "Completed",
    priority: "High",
    time: "10:30 AM",
    date: "18 July",
    description: "Building structural survey completed. Fire exits and electrical systems verified.",
  },
  {
    id: "2",
    siteName: "Miscellaneous/Others",
    clientName: "Kamlesh Kamo",
    status: "Completed",
    priority: "Medium",
    time: "11:15 AM",
    date: "18 July",
    description: "Electrical inspection and backup generator load audit passed.",
  },
  {
    id: "3",
    siteName: "Public infrastructure survey",
    clientName: "Vikram Patel",
    status: "Pending",
    priority: "High",
    time: "02:00 PM",
    date: "18 July",
    description: "Scheduled safety audit and perimeter boundary check.",
  },
];

// Circular Progress Component
function CircularProgress({ percentage = 40, size = 70, strokeWidth = 7 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={{ transform: [{ rotate: "-90deg" }] }}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#334155"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#4CAF50"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </Svg>
      <Text style={styles.progressText}>{percentage}%</Text>
    </View>
  );
}

export default function DashboardScreen() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <CustomHeader
        title="SmartSurvey"
        subtitle="Welcome 👋 Sushant Ravi"
        onOpenStudentModal={() => setModalVisible(true)}
      />

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Today's Survey Count Card */}
        <View style={styles.countCard}>
          <View style={styles.countLeft}>
            <View style={styles.countIconRow}>
              <View style={styles.calendarIcon}>
                <Ionicons name="calendar" size={18} color="#4CAF50" />
              </View>
              <Text style={styles.countLabel}>Today's Survey Count</Text>
            </View>
            <Text style={styles.countNumber}>05</Text>
          </View>
          <CircularProgress percentage={40} size={70} strokeWidth={7} />
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          <QuickActionCard
            title="New Survey"
            icon="add-circle-outline"
            iconColor="#4CAF50"
            onPress={() => router.push("/(tabs)/new_survey")}
          />
          <QuickActionCard
            title="Unsynced"
            icon="cloud-offline-outline"
            iconColor="#F59E0B"
            onPress={() => setModalVisible(true)}
          />
          <QuickActionCard
            title="Pending"
            icon="time-outline"
            iconColor="#EF4444"
            onPress={() => router.push("/(tabs)/history")}
          />
          <QuickActionCard
            title="Form Info"
            icon="document-text-outline"
            iconColor="#6366F1"
            onPress={() => setModalVisible(true)}
          />
        </View>

        {/* Recent Survey Summary */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Survey Summary</Text>
          <Pressable onPress={() => router.push("/(tabs)/history")}>
            <Text style={styles.viewAllText}>View All →</Text>
          </Pressable>
        </View>

        {RECENT_SURVEYS.map((item) => (
          <SurveySummaryCard
            key={item.id}
            siteName={item.siteName}
            clientName={item.clientName}
            status={item.status}
            priority={item.priority}
            time={item.time}
            date={item.date}
            description={item.description}
            onPress={() => router.push("/survey")}
          />
        ))}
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
  countCard: {
    backgroundColor: "#1E293B",
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#334155",
  },
  countLeft: {
    flex: 1,
    marginRight: 14,
  },
  countIconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  calendarIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  countLabel: {
    color: "#94A3B8",
    fontSize: 13,
    fontWeight: "600",
  },
  countNumber: {
    color: "#F8FAFC",
    fontSize: 42,
    fontWeight: "900",
    lineHeight: 48,
  },
  progressText: {
    position: "absolute",
    fontSize: 14,
    fontWeight: "800",
    color: "#4CAF50",
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#F8FAFC",
    marginBottom: 12,
  },
  viewAllText: {
    color: "#4CAF50",
    fontSize: 13,
    fontWeight: "700",
  },
  actionGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1E293B",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#334155",
  },
});