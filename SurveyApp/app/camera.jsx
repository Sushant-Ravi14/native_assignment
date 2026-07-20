import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";
import CustomHeader from "@/components/CustomHeader";
import StudentDetailsModal from "@/components/StudentDetailsModal";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const [captureTime, setCaptureTime] = useState("");
  const [loading, setLoading] = useState(true);
  const [facing, setFacing] = useState("back");
  const [modalVisible, setModalVisible] = useState(false);

  const cameraRef = useRef(null);

  useEffect(() => {
    const initializeCamera = async () => {
      if (!permission?.granted) {
        await requestPermission();
      }
      setTimeout(() => {
        setLoading(false);
      }, 800);
    };

    initializeCamera();
  }, []);

  const toggleCameraFacing = () => {
    setFacing((current) => (current === "back" ? "front" : "back"));
  };

  const takePicture = async () => {
    if (!cameraRef.current) return;

    try {
      const result = await cameraRef.current.takePictureAsync({
        quality: 0.8,
      });
      setPhoto(result.uri);
      const currentTime = new Date().toLocaleString();
      setCaptureTime(currentTime);
    } catch (error) {
      console.log("Camera capture error:", error);
      Alert.alert("Error", "Failed to capture photo. Please try again.");
    }
  };

  const retakePhoto = () => {
    setPhoto(null);
    setCaptureTime("");
  };

  const deletePhoto = () => {
    Alert.alert(
      "Delete Photo",
      "Are you sure you want to delete this photo?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setPhoto(null);
            setCaptureTime("");
          },
        },
      ]
    );
  };

  if (!permission || loading) {
    return (
      <View style={styles.container}>
        <CustomHeader title="Camera" subtitle="Photo Capture" onOpenStudentModal={() => setModalVisible(true)} />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2E7D32" />
          <Text style={styles.loadingText}>Opening Camera...</Text>
        </View>
        <StudentDetailsModal visible={modalVisible} onClose={() => setModalVisible(false)} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <CustomHeader title="Camera" subtitle="Permission Required" onOpenStudentModal={() => setModalVisible(true)} />
        <View style={styles.center}>
          <View style={styles.permCard}>
            <Ionicons name="camera-outline" size={56} color="#2E7D32" />
            <Text style={styles.permissionTitle}>Camera Access Needed</Text>
            <Text style={styles.permissionText}>
              Camera permission is required to capture site photos for field inspection surveys.
            </Text>
            <Pressable style={styles.grantButton} onPress={requestPermission}>
              <Ionicons name="shield-checkmark" size={20} color="#FFFFFF" />
              <Text style={styles.grantButtonText}>Grant Permission</Text>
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
        title="Camera"
        subtitle="Photo Capture"
        onOpenStudentModal={() => setModalVisible(true)}
      />

      {!photo ? (
        <View style={styles.cameraContainer}>
          <CameraView ref={cameraRef} style={styles.camera} facing={facing}>
            <View style={styles.cameraOverlayTop}>
              <View style={styles.statusChip}>
                <View style={styles.redDot} />
                <Text style={styles.statusChipText}>LIVE FEED</Text>
              </View>
            </View>
          </CameraView>

          <View style={styles.cameraButtons}>
            <Pressable style={styles.switchBtn} onPress={toggleCameraFacing}>
              <Ionicons name="camera-reverse" size={24} color="#F8FAFC" />
              <Text style={styles.buttonText}>Switch</Text>
            </Pressable>

            <Pressable style={styles.captureBtn} onPress={takePicture}>
              <View style={styles.shutterInner}>
                <Ionicons name="camera" size={28} color="#FFFFFF" />
              </View>
            </Pressable>

            <View style={styles.placeholderSpace} />
          </View>
        </View>
      ) : (
        <View style={styles.previewContainer}>
          <View style={styles.imageCard}>
            <Image source={{ uri: photo }} style={styles.preview} />
            <View style={styles.timestampBanner}>
              <Ionicons name="time" size={16} color="#2E7D32" />
              <Text style={styles.timeValue}>Captured: {captureTime}</Text>
            </View>
          </View>

          <View style={styles.actionContainer}>
            <Pressable
              style={({ pressed }) => [styles.actionBtn, styles.retake, pressed && styles.pressed]}
              onPress={retakePhoto}
            >
              <Ionicons name="refresh" size={22} color="#FFFFFF" />
              <Text style={styles.actionText}>Retake</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [styles.actionBtn, styles.delete, pressed && styles.pressed]}
              onPress={deletePhoto}
            >
              <Ionicons name="trash" size={22} color="#FFFFFF" />
              <Text style={styles.actionText}>Delete</Text>
            </Pressable>
          </View>
        </View>
      )}

      <StudentDetailsModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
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
  permCard: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
    width: "100%",
  },
  permissionTitle: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 16,
    marginBottom: 8,
  },
  permissionText: {
    color: "#94A3B8",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },
  grantButton: {
    backgroundColor: "#4CAF50",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  grantButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  cameraOverlayTop: {
    padding: 20,
    alignItems: "flex-start",
  },
  statusChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 8,
  },
  redDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF4444",
  },
  statusChipText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  cameraButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 20,
    backgroundColor: "#1E293B",
    borderTopWidth: 1,
    borderTopColor: "#334155",
  },
  switchBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#334155",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    gap: 8,
  },
  captureBtn: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "rgba(46, 125, 50, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#4CAF50",
  },
  shutterInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderSpace: {
    width: 60,
  },
  buttonText: {
    color: "#F8FAFC",
    fontWeight: "700",
    fontSize: 14,
  },
  previewContainer: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
  },
  imageCard: {
    flex: 1,
    backgroundColor: "#1E293B",
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 20,
  },
  preview: {
    flex: 1,
    width: "100%",
    resizeMode: "cover",
  },
  timestampBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0F172A",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: "#334155",
    gap: 8,
  },
  timeValue: {
    color: "#4CAF50",
    fontSize: 15,
    fontWeight: "700",
  },
  actionContainer: {
    flexDirection: "row",
    gap: 14,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
  },
  retake: {
    backgroundColor: "#334155",
  },
  delete: {
    backgroundColor: "#EF4444",
  },
  actionText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});
