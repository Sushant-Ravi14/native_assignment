import { useRouter } from "expo-router";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ModalScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Ionicons name="information-circle-outline" size={60} color="#38BDF8" />
      <Text style={styles.title}>Smart Field Survey App</Text>
      <Text style={styles.subtitle}>Built with Expo SDK 54 & React Native</Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Go Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#0F172A",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 16,
  },
  subtitle: {
    color: "#94A3B8",
    fontSize: 14,
    marginTop: 6,
  },
  button: {
    backgroundColor: "#38BDF8",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
    marginTop: 24,
  },
  buttonText: {
    color: "#0F172A",
    fontWeight: "800",
    fontSize: 16,
  },
});
