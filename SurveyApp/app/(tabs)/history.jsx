import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
  Alert,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import CustomHeader from "@/components/CustomHeader";
import SurveySummaryCard from "@/components/SurveySummaryCard";
import StudentDetailsModal from "@/components/StudentDetailsModal";

export default function SurveyHistoryScreen() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [selectedSurvey, setSelectedSurvey] = useState(null);

  const [surveys, setSurveys] = useState([
    {
      id: "1",
      siteName: "ABC North Zone School",
      clientName: "Aditya Sharma",
      description: "Building structural survey completed. Verified fire exits, roof waterproofing, and electrical systems.",
      priority: "High",
      status: "Completed",
      date: "18-07-2026",
      time: "10:30 AM",
      location: "23.2395° N, 72.4960° E",
    },
    {
      id: "2",
      siteName: "XYZ Tech College Campus",
      clientName: "Kamlesh Kamo",
      description: "Electrical inspection and backup diesel generator load testing passed.",
      priority: "Medium",
      status: "Completed",
      date: "17-07-2026",
      time: "11:15 AM",
      location: "23.2410° N, 72.5012° E",
    },
    {
      id: "3",
      siteName: "Government Municipal Office",
      clientName: "Vikram Patel",
      description: "Comprehensive occupational safety audit and accessibility compliance check.",
      priority: "Low",
      status: "Completed",
      date: "16-07-2026",
      time: "03:45 PM",
      location: "23.2300° N, 72.4800° E",
    },
    {
      id: "4",
      siteName: "Sector 4 Industrial Park",
      clientName: "Rahul Verma",
      description: "Site mapping, soil bearing capacity test, and boundary wall alignment.",
      priority: "High",
      status: "In Progress",
      date: "15-07-2026",
      time: "09:00 AM",
      location: "23.2550° N, 72.5200° E",
    },
    {
      id: "5",
      siteName: "City Mall Annex Building",
      clientName: "Ananya Sharma",
      description: "HVAC cooling efficiency and ventilation duct smoke test.",
      priority: "Medium",
      status: "Completed",
      date: "14-07-2026",
      time: "01:20 PM",
      location: "23.2200° N, 72.4700° E",
    },
  ]);

  const [search, setSearch] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("All");

  const deleteSurvey = (id, siteName) => {
    Alert.alert(
      "Delete Survey Confirmation 🗑️",
      `Are you sure you want to delete the field survey record for "${siteName}"? This action cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setSurveys(surveys.filter((survey) => survey.id !== id));
          },
        },
      ]
    );
  };

  const filteredSurveys = surveys.filter((survey) => {
    const matchesSearch =
      survey.siteName.toLowerCase().includes(search.toLowerCase()) ||
      survey.clientName.toLowerCase().includes(search.toLowerCase()) ||
      survey.description.toLowerCase().includes(search.toLowerCase());

    const matchesPriority = selectedPriority === "All" || survey.priority === selectedPriority;

    return matchesSearch && matchesPriority;
  });

  return (
    <View style={styles.container}>
      <CustomHeader
        title="Survey History"
        subtitle="Field Inspection Archive"
        onOpenStudentModal={() => setModalVisible(true)}
      />

      <View style={styles.body}>
        {/* Search Input */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search site, client, or notes..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")} hitSlop={10}>
              <Ionicons name="close-circle" size={20} color="#9CA3AF" />
            </Pressable>
          )}
        </View>

        {/* Priority Filter Chips */}
        <View style={styles.filterRow}>
          {["All", "High", "Medium", "Low"].map((priority) => {
            const active = selectedPriority === priority;
            const color =
              priority === "High"
                ? "#EF4444"
                : priority === "Medium"
                ? "#F59E0B"
                : priority === "Low"
                ? "#22C55E"
                : "#2E7D32";

            return (
              <Pressable
                key={priority}
                style={[
                  styles.filterChip,
                  active && { backgroundColor: `${color}15`, borderColor: color },
                ]}
                onPress={() => setSelectedPriority(priority)}
              >
                {priority !== "All" && (
                  <View style={[styles.filterDot, { backgroundColor: color }]} />
                )}
                <Text style={[styles.filterChipText, active && { color }]}>{priority}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Survey List */}
        {filteredSurveys.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconBox}>
              <Ionicons name="folder-open-outline" size={54} color="#9CA3AF" />
            </View>
            <Text style={styles.emptyTitle}>No Surveys Matching</Text>
            <Text style={styles.emptyText}>
              We couldn't find any surveys for "{search}" with priority "{selectedPriority}".
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredSurveys}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 110 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <SurveySummaryCard
                siteName={item.siteName}
                clientName={item.clientName}
                status={item.status}
                priority={item.priority}
                time={item.time}
                date={item.date}
                description={item.description}
                onPress={() => {
                  setSelectedSurvey(item);
                  setDetailsModalVisible(true);
                }}
                onDelete={() => deleteSurvey(item.id, item.siteName)}
              />
            )}
          />
        )}
      </View>

      {/* View Details Modal */}
      <Modal visible={detailsModalVisible} transparent animationType="slide" onRequestClose={() => setDetailsModalVisible(false)}>
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            {selectedSurvey && (
              <>
                <View style={styles.modalHeaderRow}>
                  <View style={styles.modalIconBox}>
                    <Ionicons name="business" size={26} color="#2E7D32" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.modalTitle} numberOfLines={1}>{selectedSurvey.siteName}</Text>
                    <Text style={styles.modalSub}>ID: SRV-2026-00{selectedSurvey.id}</Text>
                  </View>
                  <Pressable onPress={() => setDetailsModalVisible(false)}>
                    <Ionicons name="close-circle" size={26} color="#9CA3AF" />
                  </Pressable>
                </View>

                <View style={styles.modalDivider} />

                <View style={styles.modalDetailRow}>
                  <Text style={styles.detailLabel}>Client Name</Text>
                  <Text style={styles.detailValue}>{selectedSurvey.clientName}</Text>
                </View>

                <View style={styles.modalDetailRow}>
                  <Text style={styles.detailLabel}>Priority & Status</Text>
                  <Text style={styles.detailValue}>{selectedSurvey.priority} Priority • {selectedSurvey.status}</Text>
                </View>

                <View style={styles.modalDetailRow}>
                  <Text style={styles.detailLabel}>Inspection Timestamp</Text>
                  <Text style={styles.detailValue}>{selectedSurvey.date} at {selectedSurvey.time}</Text>
                </View>

                <View style={styles.modalDetailRow}>
                  <Text style={styles.detailLabel}>GPS Coordinates</Text>
                  <Text style={styles.detailValue}>{selectedSurvey.location}</Text>
                </View>

                <View style={styles.modalDetailRow}>
                  <Text style={styles.detailLabel}>Observations & Notes</Text>
                  <Text style={styles.detailNotes}>{selectedSurvey.description}</Text>
                </View>

                <View style={styles.modalBtnRow}>
                  <Pressable
                    style={[styles.modalActionBtn, styles.editModalBtn]}
                    onPress={() => {
                      setDetailsModalVisible(false);
                      router.push("/survey");
                    }}
                  >
                    <Ionicons name="pencil" size={18} color="#FFFFFF" />
                    <Text style={styles.modalBtnText}>Edit in Preview</Text>
                  </Pressable>

                  <Pressable
                    style={[styles.modalActionBtn, styles.closeModalBtn]}
                    onPress={() => setDetailsModalVisible(false)}
                  >
                    <Text style={styles.modalBtnTextDark}>Close</Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      <StudentDetailsModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  body: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 16,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E293B",
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 14,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: "#F8FAFC",
    paddingVertical: 14,
    fontSize: 15,
    fontWeight: "500",
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
    gap: 8,
  },
  filterChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1E293B",
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    gap: 6,
  },
  filterDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  filterChipText: {
    color: "#94A3B8",
    fontWeight: "700",
    fontSize: 13,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
    marginTop: -40,
  },
  emptyIconBox: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#1E293B",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#334155",
  },
  emptyTitle: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "800",
  },
  emptyText: {
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
    fontSize: 14,
  },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalCard: {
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
  },
  modalHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  modalIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalTitle: {
    color: "#F8FAFC",
    fontSize: 20,
    fontWeight: "800",
  },
  modalSub: {
    color: "#4CAF50",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2,
  },
  modalDivider: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 16,
  },
  modalDetailRow: {
    marginBottom: 14,
  },
  detailLabel: {
    color: "#94A3B8",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  detailValue: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 2,
  },
  detailNotes: {
    color: "#F8FAFC",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
    backgroundColor: "#0F172A",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
  },
  modalBtnRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 18,
  },
  modalActionBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  editModalBtn: {
    backgroundColor: "#4CAF50",
  },
  closeModalBtn: {
    backgroundColor: "#334155",
  },
  modalBtnText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 15,
  },
  modalBtnTextDark: {
    color: "#F8FAFC",
    fontWeight: "800",
    fontSize: 15,
  },
});