import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import CustomHeader from "@/components/CustomHeader";
import StudentDetailsModal from "@/components/StudentDetailsModal";

export default function ClipboardScreen() {
  const [clipboardData, setClipboardData] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [lastCopied, setLastCopied] = useState("");

  // Read current clipboard content when screen opens
  useEffect(() => {
    const checkInitialClipboard = async () => {
      try {
        const text = await Clipboard.getStringAsync();
        if (text) {
          setLastCopied(text);
        }
      } catch (e) {
        console.log(e);
      }
    };
    checkInitialClipboard();
  }, []);

  const copyText = async (text, label) => {
    await Clipboard.setStringAsync(text);
    setLastCopied(text);
    Alert.alert("Copied ✅", `${label} copied to clipboard.`);
  };

  const pasteClipboard = async () => {
    try {
      const text = await Clipboard.getStringAsync();
      if (!text) {
        Alert.alert("Empty Clipboard", "Your clipboard has no text content right now.");
        return;
      }
      setClipboardData(text);
      Alert.alert("Pasted 📋", "Clipboard content pasted into notes area.");
    } catch (e) {
      Alert.alert("Error", "Could not read from clipboard.");
    }
  };

  const clearClipboard = async () => {
    Alert.alert(
      "Clear Clipboard",
      "Are you sure you want to clear the clipboard and notes?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            await Clipboard.setStringAsync("");
            setClipboardData("");
            setLastCopied("");
            Alert.alert("Cleared 🗑️", "Clipboard data cleared.");
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <CustomHeader
        title="Clipboard"
        subtitle="Copy, Paste & Notes"
        onOpenStudentModal={() => setModalVisible(true)}
      />

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Last Copied Display */}
        <View style={styles.lastCopiedCard}>
          <View style={styles.lastCopiedHeader}>
            <Ionicons name="clipboard" size={20} color="#2E7D32" />
            <Text style={styles.lastCopiedTitle}>Current Clipboard Content</Text>
          </View>
          <Text style={styles.lastCopiedText} numberOfLines={3}>
            {lastCopied || "Clipboard is empty — copy something to see it here."}
          </Text>
          {lastCopied ? (
            <Pressable
              style={({ pressed }) => [styles.refreshClipBtn, pressed && styles.pressed]}
              onPress={async () => {
                const text = await Clipboard.getStringAsync();
                setLastCopied(text || "");
              }}
            >
              <Ionicons name="refresh" size={16} color="#2E7D32" />
              <Text style={styles.refreshClipText}>Refresh</Text>
            </Pressable>
          ) : null}
        </View>

        {/* Quick Copy Section */}
        <Text style={styles.sectionTitle}>Quick Copy Actions</Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, { backgroundColor: "rgba(46, 125, 50, 0.1)" }]}>
              <Ionicons name="id-card-outline" size={22} color="#2E7D32" />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.label}>Survey ID</Text>
              <Text style={styles.helperText}>Enter a Survey ID to copy</Text>
            </View>
          </View>
          <View style={styles.copyRow}>
            <TextInput
              style={styles.copyInput}
              placeholder="e.g. SURVEY-2026-001"
              placeholderTextColor="#9CA3AF"
              onSubmitEditing={(e) => {
                if (e.nativeEvent.text.trim()) {
                  copyText(e.nativeEvent.text.trim(), "Survey ID");
                }
              }}
              returnKeyType="done"
            />
            <Pressable
              style={({ pressed }) => [styles.copySmallBtn, { backgroundColor: "#2E7D32" }, pressed && styles.pressed]}
              onPress={() => Alert.alert("Tip", "Type a Survey ID above and press Enter to copy.")}
            >
              <Ionicons name="copy-outline" size={16} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, { backgroundColor: "rgba(16, 185, 129, 0.1)" }]}>
              <Ionicons name="call-outline" size={22} color="#10B981" />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.label}>Contact Number</Text>
              <Text style={styles.helperText}>Enter a phone number to copy</Text>
            </View>
          </View>
          <View style={styles.copyRow}>
            <TextInput
              style={styles.copyInput}
              placeholder="e.g. +91 98765 43210"
              placeholderTextColor="#9CA3AF"
              keyboardType="phone-pad"
              onSubmitEditing={(e) => {
                if (e.nativeEvent.text.trim()) {
                  copyText(e.nativeEvent.text.trim(), "Contact Number");
                }
              }}
              returnKeyType="done"
            />
            <Pressable
              style={({ pressed }) => [styles.copySmallBtn, { backgroundColor: "#10B981" }, pressed && styles.pressed]}
              onPress={() => Alert.alert("Tip", "Type a phone number above and press Enter to copy.")}
            >
              <Ionicons name="copy-outline" size={16} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, { backgroundColor: "rgba(245, 158, 11, 0.1)" }]}>
              <Ionicons name="location-outline" size={22} color="#F59E0B" />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.label}>Location Coordinates</Text>
              <Text style={styles.helperText}>Enter coordinates to copy</Text>
            </View>
          </View>
          <View style={styles.copyRow}>
            <TextInput
              style={styles.copyInput}
              placeholder="e.g. 23.2395, 72.4960"
              placeholderTextColor="#9CA3AF"
              onSubmitEditing={(e) => {
                if (e.nativeEvent.text.trim()) {
                  copyText(e.nativeEvent.text.trim(), "Location");
                }
              }}
              returnKeyType="done"
            />
            <Pressable
              style={({ pressed }) => [styles.copySmallBtn, { backgroundColor: "#F59E0B" }, pressed && styles.pressed]}
              onPress={() => Alert.alert("Tip", "Type coordinates above and press Enter to copy.")}
            >
              <Ionicons name="copy-outline" size={16} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        {/* Paste Notes Section */}
        <Text style={styles.sectionTitle}>Paste Notes</Text>

        <View style={styles.notesCard}>
          <View style={styles.notesHeader}>
            <View style={styles.notesTitleRow}>
              <Ionicons name="document-text" size={20} color="#2E7D32" />
              <Text style={styles.notesHeaderTitle}>Notes Workspace</Text>
            </View>
            <Pressable
              style={({ pressed }) => [styles.pasteSmallBtn, pressed && styles.pressed]}
              onPress={pasteClipboard}
            >
              <Ionicons name="clipboard-outline" size={16} color="#FFFFFF" />
              <Text style={styles.pasteSmallText}>Paste</Text>
            </Pressable>
          </View>

          <TextInput
            style={styles.input}
            placeholder="Tap 'Paste' to insert clipboard content or type notes here..."
            placeholderTextColor="#9CA3AF"
            multiline
            value={clipboardData}
            onChangeText={setClipboardData}
          />

          <View style={styles.notesFooterRow}>
            <Text style={styles.charCount}>{clipboardData.length} characters</Text>
            {clipboardData.length > 0 && (
              <Pressable onPress={() => setClipboardData("")}>
                <Text style={styles.clearText}>Clear Notes</Text>
              </Pressable>
            )}
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [styles.clearBtn, pressed && styles.pressed]}
          onPress={clearClipboard}
        >
          <Ionicons name="trash-outline" size={20} color="#FFFFFF" />
          <Text style={styles.clearBtnText}>Clear Clipboard Data</Text>
        </Pressable>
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
  sectionTitle: {
    color: "#F8FAFC",
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 14,
    letterSpacing: 0.3,
  },
  lastCopiedCard: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 22,
  },
  lastCopiedHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  lastCopiedTitle: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "800",
  },
  lastCopiedText: {
    color: "#94A3B8",
    fontSize: 14,
    lineHeight: 20,
  },
  refreshClipBtn: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    marginTop: 10,
    gap: 4,
  },
  refreshClipText: {
    color: "#4CAF50",
    fontSize: 12,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#334155",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  cardInfo: {
    flex: 1,
  },
  label: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "700",
  },
  helperText: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 2,
  },
  copyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  copyInput: {
    flex: 1,
    backgroundColor: "#0F172A",
    borderRadius: 12,
    color: "#F8FAFC",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#334155",
  },
  copySmallBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  notesCard: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 20,
  },
  notesHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  notesTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  notesHeaderTitle: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "800",
  },
  pasteSmallBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4CAF50",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 4,
  },
  pasteSmallText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  input: {
    backgroundColor: "#0F172A",
    borderRadius: 14,
    color: "#F8FAFC",
    minHeight: 130,
    padding: 16,
    textAlignVertical: "top",
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#334155",
  },
  notesFooterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  charCount: {
    color: "#94A3B8",
    fontSize: 12,
  },
  clearText: {
    color: "#F59E0B",
    fontSize: 12,
    fontWeight: "700",
  },
  clearBtn: {
    backgroundColor: "#EF4444",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
  },
  clearBtnText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});
