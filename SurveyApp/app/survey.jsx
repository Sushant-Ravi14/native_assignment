import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  Pressable,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import CustomHeader from "@/components/CustomHeader";
import StudentDetailsModal from "@/components/StudentDetailsModal";

export default function SurveyPreviewScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const [survey, setSurvey] = useState({
    siteName: "",
    clientName: "",
    contactNumber: "",
    location: "",
    priority: "High",
    date: new Date().toLocaleDateString("en-GB"),
    notes: "",
    photo: null,
  });

  const handleSubmit = () => {
    Alert.alert(
      "Survey Submitted Successfully ✅",
      `Site: ${survey.siteName}\nClient: ${survey.clientName}\nStatus: Logged into Cloud Database.`
    );
  };

  const handleEdit = () => {
    if (isEditing) {
      Alert.alert("Changes Saved 💾", "Survey inspection details updated successfully.");
    }
    setIsEditing(!isEditing);
  };

  return (
    <View style={styles.container}>
      <CustomHeader
        title="Survey Preview"
        subtitle="Inspection Review & Submission"
        onOpenStudentModal={() => setModalVisible(true)}
      />

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: 50 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Mode Banner */}
        <View style={[styles.modeBanner, { backgroundColor: isEditing ? "rgba(245, 158, 11, 0.1)" : "rgba(46, 125, 50, 0.08)" }]}>
          <Ionicons
            name={isEditing ? "create-outline" : "eye-outline"}
            size={20}
            color={isEditing ? "#F59E0B" : "#2E7D32"}
          />
          <Text style={[styles.modeText, { color: isEditing ? "#F59E0B" : "#2E7D32" }]}>
            {isEditing ? "Editing Mode Active — Modify fields below" : "Preview Mode — Verified Ready for Submission"}
          </Text>
        </View>

        {/* Photo Section */}
        {survey.photo ? (
          <View style={styles.photoContainer}>
            <Image source={{ uri: survey.photo }} style={styles.image} />
            <View style={styles.photoBadge}>
              <Ionicons name="camera" size={14} color="#FFFFFF" />
              <Text style={styles.photoBadgeText}>Site Photo Captured</Text>
            </View>
          </View>
        ) : (
          <View style={styles.noPhotoCard}>
            <Ionicons name="camera-outline" size={40} color="#9CA3AF" />
            <Text style={styles.noPhotoText}>No photo captured yet</Text>
          </View>
        )}

        {/* Form Details Card */}
        <View style={styles.card}>
          {/* Site Name */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Ionicons name="business-outline" size={16} color="#2E7D32" />
              <Text style={styles.label}>Site Name</Text>
            </View>
            <TextInput
              style={[styles.input, isEditing && styles.editingInput]}
              editable={isEditing}
              value={survey.siteName}
              onChangeText={(text) => setSurvey({ ...survey, siteName: text })}
            />
          </View>

          {/* Client Name */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Ionicons name="person-outline" size={16} color="#2E7D32" />
              <Text style={styles.label}>Client Name</Text>
            </View>
            <TextInput
              style={[styles.input, isEditing && styles.editingInput]}
              editable={isEditing}
              value={survey.clientName}
              onChangeText={(text) => setSurvey({ ...survey, clientName: text })}
            />
          </View>

          {/* Contact Number */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Ionicons name="call-outline" size={16} color="#2E7D32" />
              <Text style={styles.label}>Contact Number</Text>
            </View>
            <TextInput
              style={[styles.input, isEditing && styles.editingInput]}
              editable={isEditing}
              value={survey.contactNumber}
              onChangeText={(text) => setSurvey({ ...survey, contactNumber: text })}
            />
          </View>

          {/* Location */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Ionicons name="location-outline" size={16} color="#2E7D32" />
              <Text style={styles.label}>GPS Location</Text>
            </View>
            <TextInput
              style={[styles.input, isEditing && styles.editingInput]}
              editable={isEditing}
              value={survey.location}
              onChangeText={(text) => setSurvey({ ...survey, location: text })}
            />
          </View>

          {/* Priority & Date Row */}
          <View style={styles.rowFields}>
            <View style={[styles.fieldGroup, { flex: 1, marginRight: 10 }]}>
              <View style={styles.labelRow}>
                <Ionicons name="flag-outline" size={16} color="#EF4444" />
                <Text style={styles.label}>Priority</Text>
              </View>
              <TextInput
                style={[styles.input, isEditing && styles.editingInput]}
                editable={isEditing}
                value={survey.priority}
                onChangeText={(text) => setSurvey({ ...survey, priority: text })}
              />
            </View>

            <View style={[styles.fieldGroup, { flex: 1 }]}>
              <View style={styles.labelRow}>
                <Ionicons name="calendar-outline" size={16} color="#22C55E" />
                <Text style={styles.label}>Inspection Date</Text>
              </View>
              <TextInput
                style={[styles.input, isEditing && styles.editingInput]}
                editable={isEditing}
                value={survey.date}
                onChangeText={(text) => setSurvey({ ...survey, date: text })}
              />
            </View>
          </View>

          {/* Notes */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Ionicons name="document-text-outline" size={16} color="#2E7D32" />
              <Text style={styles.label}>Survey Notes & Observations</Text>
            </View>
            <TextInput
              style={[styles.input, styles.notesInput, isEditing && styles.editingInput]}
              multiline
              editable={isEditing}
              value={survey.notes}
              onChangeText={(text) => setSurvey({ ...survey, notes: text })}
            />
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <Pressable
            style={({ pressed }) => [styles.editBtn, pressed && styles.pressed]}
            onPress={handleEdit}
          >
            <Ionicons name={isEditing ? "checkmark-circle" : "pencil"} size={20} color="#FFFFFF" />
            <Text style={styles.buttonText}>
              {isEditing ? "Save Changes" : "Edit Survey"}
            </Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.submitBtn, pressed && styles.pressed]}
            onPress={handleSubmit}
          >
            <Ionicons name="cloud-upload" size={20} color="#FFFFFF" />
            <Text style={styles.buttonText}>Submit Survey</Text>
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
  modeBanner: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginBottom: 16,
    gap: 10,
  },
  modeText: {
    fontSize: 13,
    fontWeight: "700",
  },
  photoContainer: {
    position: "relative",
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#334155",
  },
  photoBadge: {
    position: "absolute",
    bottom: 12,
    right: 12,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  photoBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  noPhotoCard: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#334155",
    borderStyle: "dashed",
    marginBottom: 20,
  },
  noPhotoText: {
    color: "#94A3B8",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTitle: {
    color: "#F8FAFC",
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 16,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  rowFields: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  label: {
    color: "#94A3B8",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: "#0F172A",
    color: "#F8FAFC",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    fontSize: 15,
    fontWeight: "600",
    borderWidth: 1,
    borderColor: "#334155",
  },
  editingInput: {
    borderWidth: 1.5,
    borderColor: "#F59E0B",
    backgroundColor: "rgba(245, 158, 11, 0.1)",
  },
  notesInput: {
    minHeight: 110,
    textAlignVertical: "top",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 14,
    marginTop: 24,
  },
  editBtn: {
    flex: 1,
    backgroundColor: "#F59E0B",
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  submitBtn: {
    flex: 1,
    backgroundColor: "#4CAF50",
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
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
