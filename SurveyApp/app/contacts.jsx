import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import * as Contacts from "expo-contacts";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import CustomHeader from "@/components/CustomHeader";
import ContactAvatar from "@/components/ContactAvatar";
import StudentDetailsModal from "@/components/StudentDetailsModal";

export default function ContactsScreen() {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const fetchContacts = async () => {
    try {
      const { status } = await Contacts.requestPermissionsAsync();

      if (status !== "granted") {
        setPermissionDenied(true);
        Alert.alert(
          "Permission Denied",
          "Contacts permission is required to fetch your phone contacts. Please enable it from Settings."
        );
        setLoading(false);
        setRefreshing(false);
        return;
      }

      setPermissionDenied(false);

      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });

      if (data && data.length > 0) {
        setContacts(data);
        setFilteredContacts(data);
      } else {
        setContacts([]);
        setFilteredContacts([]);
      }
    } catch (error) {
      console.log("Error fetching contacts:", error);
      Alert.alert("Error", "Failed to fetch contacts from your device.");
      setContacts([]);
      setFilteredContacts([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleSearch = (text) => {
    setSearch(text);
    const filtered = contacts.filter((contact) =>
      contact.name?.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredContacts(filtered);
  };

  const copyNumber = async (number, name) => {
    if (!number) {
      Alert.alert("No Number", `No phone number is available for ${name || "this contact"}.`);
      return;
    }

    await Clipboard.setStringAsync(number);
    Alert.alert("Copied ✅", `${number} copied to clipboard.`);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setSearch("");
    fetchContacts();
  };

  const renderItem = ({ item }) => {
    const number = item.phoneNumbers?.[0]?.number || null;

    return (
      <View style={styles.contactCard}>
        <ContactAvatar name={item.name} size={50} />

        <View style={styles.contactInfo}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name || "Unnamed Contact"}
          </Text>
          <View style={styles.phoneRow}>
            <Ionicons
              name={number ? "call-outline" : "alert-circle-outline"}
              size={14}
              color={number ? "#9CA3AF" : "#EF4444"}
            />
            <Text style={[styles.number, !number && { color: "#EF4444" }]}>
              {number || "No Number"}
            </Text>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.copyBtn,
            !number && styles.copyBtnDisabled,
            pressed && styles.pressed,
          ]}
          onPress={() => copyNumber(number, item.name)}
        >
          <Ionicons name="copy-outline" size={16} color="#FFFFFF" />
          <Text style={styles.copyText}>Copy</Text>
        </Pressable>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <CustomHeader title="Contacts" subtitle="Phone Book" onOpenStudentModal={() => setModalVisible(true)} />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2E7D32" />
          <Text style={styles.loadingText}>Fetching Contacts...</Text>
        </View>
        <StudentDetailsModal visible={modalVisible} onClose={() => setModalVisible(false)} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CustomHeader
        title="Contacts"
        subtitle="Phone Book & Quick Copy"
        onOpenStudentModal={() => setModalVisible(true)}
      />

      <View style={styles.body}>
        {/* Counter Badge & Search */}
        <View style={styles.topSection}>
          <View style={styles.counterRow}>
            <View style={styles.counterChip}>
              <Ionicons name="people" size={16} color="#2E7D32" />
              <Text style={styles.counterText}>Total: {filteredContacts.length}</Text>
            </View>
            <Text style={styles.pullHint}>Pull down to refresh</Text>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search by name..."
              placeholderTextColor="#9CA3AF"
              value={search}
              onChangeText={handleSearch}
            />
            {search.length > 0 && (
              <Pressable onPress={() => handleSearch("")} hitSlop={10}>
                <Ionicons name="close-circle" size={20} color="#9CA3AF" />
              </Pressable>
            )}
          </View>
        </View>

        {permissionDenied ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconBox}>
              <Ionicons name="lock-closed-outline" size={54} color="#EF4444" />
            </View>
            <Text style={styles.emptyTitle}>Permission Required</Text>
            <Text style={styles.emptyText}>
              Contacts access was denied. Please grant contacts permission from your device settings and pull to refresh.
            </Text>
            <Pressable
              style={({ pressed }) => [styles.retryBtn, pressed && styles.pressed]}
              onPress={onRefresh}
            >
              <Ionicons name="refresh" size={18} color="#FFFFFF" />
              <Text style={styles.retryText}>Retry</Text>
            </Pressable>
          </View>
        ) : filteredContacts.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconBox}>
              <Ionicons name="person-remove-outline" size={54} color="#9CA3AF" />
            </View>
            <Text style={styles.emptyTitle}>No Contacts Found</Text>
            <Text style={styles.emptyText}>
              {search
                ? `No contact matching "${search}". Try a different name.`
                : "Your phone book is empty. Add contacts to your device and pull to refresh."}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredContacts}
            keyExtractor={(item, index) => (item.id ? item.id.toString() : index.toString())}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 90 }}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#2E7D32" />
            }
          />
        )}
      </View>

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
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#F8FAFC",
    marginTop: 12,
    fontSize: 16,
    fontWeight: "600",
  },
  topSection: {
    marginBottom: 16,
  },
  counterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  counterChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: "#334155",
  },
  counterText: {
    color: "#4CAF50",
    fontSize: 13,
    fontWeight: "700",
  },
  pullHint: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "500",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E293B",
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#334155",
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
  contactCard: {
    backgroundColor: "#1E293B",
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#334155",
  },
  contactInfo: {
    flex: 1,
    marginLeft: 14,
    marginRight: 10,
  },
  name: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "700",
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 4,
  },
  number: {
    color: "#94A3B8",
    fontSize: 13,
    fontWeight: "500",
  },
  copyBtn: {
    backgroundColor: "#4CAF50",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  copyBtnDisabled: {
    backgroundColor: "#334155",
    opacity: 0.6,
  },
  copyText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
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
  retryBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4CAF50",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
    marginTop: 20,
    gap: 8,
  },
  retryText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 15,
  },
});
