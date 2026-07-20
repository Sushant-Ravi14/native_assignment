import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import * as Location from "expo-location";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import CustomHeader from "@/components/CustomHeader";
import StudentDetailsModal from "@/components/StudentDetailsModal";

export default function LocationScreen() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const getLocation = async () => {
    try {
      setLoading(true);
      setErrorMsg(null);

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setErrorMsg("Location permission was denied. Please enable it from Settings.");
        setLocation(null);
        setLoading(false);
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setLocation(currentLocation);
    } catch (error) {
      console.log("Location error:", error);
      setErrorMsg("Failed to get location. Please check your GPS settings and try again.");
      setLocation(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  const copyLocation = async () => {
    if (!location) return;

    const text = `Latitude: ${location.coords.latitude.toFixed(6)}\nLongitude: ${location.coords.longitude.toFixed(6)}\nAccuracy: ${location.coords.accuracy.toFixed(2)} meters`;

    await Clipboard.setStringAsync(text);

    Alert.alert("Copied ✅", "Location copied to clipboard successfully.");
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <CustomHeader title="GPS Location" subtitle="Geotagging" onOpenStudentModal={() => setModalVisible(true)} />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2E7D32" />
          <Text style={styles.loadingText}>Fetching Location...</Text>
        </View>
        <StudentDetailsModal visible={modalVisible} onClose={() => setModalVisible(false)} />
      </View>
    );
  }

  // Error or permission denied state
  if (errorMsg || !location) {
    return (
      <View style={styles.container}>
        <CustomHeader title="GPS Location" subtitle="Geotagging" onOpenStudentModal={() => setModalVisible(true)} />
        <View style={styles.center}>
          <View style={styles.errorCard}>
            <Ionicons name="location-outline" size={56} color="#EF4444" />
            <Text style={styles.errorTitle}>Location Unavailable</Text>
            <Text style={styles.errorText}>
              {errorMsg || "Could not retrieve your current location."}
            </Text>
            <Pressable
              style={({ pressed }) => [styles.retryButton, pressed && styles.pressed]}
              onPress={getLocation}
            >
              <Ionicons name="refresh" size={20} color="#FFFFFF" />
              <Text style={styles.retryButtonText}>Retry</Text>
            </Pressable>
          </View>
        </View>
        <StudentDetailsModal visible={modalVisible} onClose={() => setModalVisible(false)} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CustomHeader
        title="GPS Location"
        subtitle="Live Coordinates"
        onOpenStudentModal={() => setModalVisible(true)}
      />

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        {/* Status Banner */}
        <View style={styles.statusBanner}>
          <View style={styles.statusChip}>
            <View style={styles.greenPulse} />
            <Text style={styles.statusChipText}>GPS ACTIVE</Text>
          </View>
          <Text style={styles.statusSub}>High-Accuracy Mode</Text>
        </View>

        {/* Coordinates Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="compass" size={24} color="#2E7D32" />
            <Text style={styles.cardTitle}>Current Location</Text>
          </View>

          <View style={styles.divider} />

          {/* Latitude */}
          <View style={styles.rowItem}>
            <View style={[styles.iconBox, { backgroundColor: "rgba(46, 125, 50, 0.1)" }]}>
              <Ionicons name="navigate-outline" size={20} color="#2E7D32" />
            </View>
            <View style={styles.itemDetails}>
              <Text style={styles.label}>Latitude</Text>
              <Text style={styles.value}>{location.coords.latitude.toFixed(6)}</Text>
            </View>
          </View>

          <View style={styles.rowDivider} />

          {/* Longitude */}
          <View style={styles.rowItem}>
            <View style={[styles.iconBox, { backgroundColor: "rgba(59, 130, 246, 0.1)" }]}>
              <Ionicons name="globe-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.itemDetails}>
              <Text style={styles.label}>Longitude</Text>
              <Text style={styles.value}>{location.coords.longitude.toFixed(6)}</Text>
            </View>
          </View>

          <View style={styles.rowDivider} />

          {/* Accuracy */}
          <View style={styles.rowItem}>
            <View style={[styles.iconBox, { backgroundColor: "rgba(34, 197, 94, 0.1)" }]}>
              <Ionicons name="speedometer-outline" size={20} color="#22C55E" />
            </View>
            <View style={styles.itemDetails}>
              <Text style={styles.label}>Accuracy</Text>
              <Text style={[styles.value, { color: "#22C55E" }]}>
                ± {location.coords.accuracy?.toFixed(2)} meters
              </Text>
            </View>
          </View>

          {location.coords.altitude != null && (
            <>
              <View style={styles.rowDivider} />
              <View style={styles.rowItem}>
                <View style={[styles.iconBox, { backgroundColor: "rgba(99, 102, 241, 0.1)" }]}>
                  <Ionicons name="trending-up-outline" size={20} color="#6366F1" />
                </View>
                <View style={styles.itemDetails}>
                  <Text style={styles.label}>Altitude</Text>
                  <Text style={styles.value}>{location.coords.altitude.toFixed(1)} m</Text>
                </View>
              </View>
            </>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonStack}>
          <Pressable
            style={({ pressed }) => [styles.refreshButton, pressed && styles.pressed]}
            onPress={getLocation}
          >
            <Ionicons name="refresh-circle" size={24} color="#FFFFFF" />
            <Text style={styles.refreshButtonText}>Refresh Location</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.copyButton, pressed && styles.pressed]}
            onPress={copyLocation}
          >
            <Ionicons name="copy" size={20} color="#FFFFFF" />
            <Text style={styles.copyButtonText}>Copy to Clipboard</Text>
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
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  loadingText: {
    color: "#F8FAFC",
    marginTop: 14,
    fontSize: 16,
    fontWeight: "600",
  },
  errorCard: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
    width: "100%",
  },
  errorTitle: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 16,
    marginBottom: 8,
  },
  errorText: {
    color: "#94A3B8",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: "#4CAF50",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },
  statusBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#1E293B",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 20,
  },
  statusChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  greenPulse: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4CAF50",
  },
  statusChipText: {
    color: "#F8FAFC",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  statusSub: {
    color: "#94A3B8",
    fontSize: 11,
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#334155",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  cardTitle: {
    color: "#F8FAFC",
    fontSize: 18,
    fontWeight: "800",
  },
  divider: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 16,
  },
  rowItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  itemDetails: {
    flex: 1,
  },
  label: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  value: {
    color: "#F8FAFC",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 2,
  },
  rowDivider: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 14,
  },
  buttonStack: {
    marginTop: 24,
    gap: 14,
  },
  refreshButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  refreshButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  copyButton: {
    backgroundColor: "#334155",
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  copyButtonText: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "800",
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});
