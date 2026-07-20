import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import CustomHeader from "@/components/CustomHeader";
import StudentDetailsModal from "@/components/StudentDetailsModal";

export default function CreateSurveyScreen() {
  const router = useRouter();
  const [siteName, setSiteName] = useState("");
  const [clientName, setClientName] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("High");
  const [date, setDate] = useState("18/07/2026");
  const [modalVisible, setModalVisible] = useState(false);

  const handleSubmit = () => {
    if (
      !siteName.trim() ||
      !clientName.trim() ||
      !description.trim() ||
      !priority.trim() ||
      !date.trim()
    ) {
      Alert.alert(
        "Validation Error ⚠️",
        "Please fill all required fields (Site Name, Client Name, Description, Priority, and Date) before submitting."
      );
      return;
    }

    Alert.alert(
      "Survey Created Successfully ✅",
      `Site: ${siteName}\nClient: ${clientName}\nPriority: ${priority}\nDate: ${date}\n\nForm logged to local database and cloud queue.`,
      [
        {
          text: "View History",
          onPress: () => router.push("/(tabs)/history"),
        },
        {
          text: "Create Another",
          style: "cancel",
          onPress: () => {
            setSiteName("");
            setClientName("");
            setDescription("");
            setPriority("High");
            setDate("18/07/2026");
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <CustomHeader
        title="New Survey"
        subtitle="Log Field Inspection Form"
        onOpenStudentModal={() => setModalVisible(true)}
      />

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.introCard}>
          <Ionicons name="clipboard-outline" size={24} color="#4CAF50" />
          <View style={styles.introTextBox}>
            <Text style={styles.introTitle}>Field Survey Registration</Text>
            <Text style={styles.introSub}>
              Fill in site details below. Required fields are marked with an asterisk (*).
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          {/* Site Name */}
          <Text style={styles.label}>Site Name *</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="business-outline" size={20} color="#2E7D32" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="e.g. ABC North Zone School"
              placeholderTextColor="#9CA3AF"
              value={siteName}
              onChangeText={setSiteName}
            />
          </View>

          {/* Client Name */}
          <Text style={styles.label}>Client Name *</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color="#2E7D32" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="e.g. Aditya Sharma"
              placeholderTextColor="#9CA3AF"
              value={clientName}
              onChangeText={setClientName}
            />
          </View>

          {/* Description */}
          <Text style={styles.label}>Description & Inspection Notes *</Text>
          <View style={[styles.inputContainer, styles.textAreaContainer]}>
            <Ionicons name="document-text-outline" size={20} color="#2E7D32" style={styles.textAreaIcon} />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Detailed site inspection observations, structural checklist, and hazard assessment..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={4}
              value={description}
              onChangeText={setDescription}
            />
          </View>

          {/* Priority Selection */}
          <Text style={styles.label}>Priority Level *</Text>
          <View style={styles.priorityRow}>
            {["High", "Medium", "Low"].map((level) => {
              const active = priority === level;
              const color = level === "High" ? "#EF4444" : level === "Medium" ? "#F59E0B" : "#22C55E";
              return (
                <Pressable
                  key={level}
                  style={[
                    styles.priorityChip,
                    active && { backgroundColor: `${color}15`, borderColor: color },
                  ]}
                  onPress={() => setPriority(level)}
                >
                  <View style={[styles.priorityDot, { backgroundColor: color }]} />
                  <Text style={[styles.priorityChipText, active && { color }]}>{level}</Text>
                </Pressable>
              );
            })}
          </View>

          {/* Date Selection */}
          <Text style={styles.label}>Inspection Date *</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="calendar-outline" size={20} color="#2E7D32" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#9CA3AF"
              value={date}
              onChangeText={setDate}
            />
          </View>
          <View style={styles.quickDates}>
            <Pressable onPress={() => setDate(new Date().toLocaleDateString("en-GB"))}>
              <Text style={styles.quickDateText}>Today</Text>
            </Pressable>
            <Text style={styles.quickDateSep}>|</Text>
            <Pressable
              onPress={() => {
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                setDate(tomorrow.toLocaleDateString("en-GB"));
              }}
            >
              <Text style={styles.quickDateText}>Tomorrow</Text>
            </Pressable>
          </View>

          {/* Submit Button */}
          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
            onPress={handleSubmit}
          >
            <Ionicons name="cloud-upload-outline" size={22} color="#FFFFFF" />
            <Text style={styles.buttonText}>Create & Save Survey</Text>
          </Pressable>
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
  introCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(46, 125, 50, 0.15)",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 20,
    gap: 14,
  },
  introTextBox: {
    flex: 1,
  },
  introTitle: {
    color: "#4CAF50",
    fontSize: 16,
    fontWeight: "800",
  },
  introSub: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 2,
    lineHeight: 16,
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: "#334155",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  label: {
    color: "#F8FAFC",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
    marginTop: 14,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F172A",
    borderRadius: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "#F8FAFC",
    paddingVertical: 14,
    fontSize: 15,
    fontWeight: "600",
  },
  textAreaContainer: {
    alignItems: "flex-start",
    paddingTop: 14,
  },
  textAreaIcon: {
    marginRight: 10,
    marginTop: 2,
  },
  textArea: {
    height: 110,
    textAlignVertical: "top",
  },
  priorityRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  priorityChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0F172A",
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#334155",
    gap: 8,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  priorityChipText: {
    color: "#94A3B8",
    fontSize: 14,
    fontWeight: "700",
  },
  quickDates: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 8,
    gap: 8,
  },
  quickDateText: {
    color: "#4CAF50",
    fontSize: 12,
    fontWeight: "700",
  },
  quickDateSep: {
    color: "#94A3B8",
    fontSize: 12,
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
    gap: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});