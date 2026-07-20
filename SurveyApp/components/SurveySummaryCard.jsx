import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SurveySummaryCard({
  siteName,
  clientName,
  status = "Completed",
  priority = "High",
  time,
  date,
  description,
  onPress,
  onDelete,
}) {
  const getStatusColor = (s) => {
    switch (s) {
      case "Completed":
        return "#22C55E";
      case "In Progress":
        return "#F59E0B";
      case "Pending":
        return "#EF4444";
      default:
        return "#2E7D32";
    }
  };

  const getStatusIcon = (s) => {
    switch (s) {
      case "Completed":
        return "checkmark-circle";
      case "In Progress":
        return "time";
      case "Pending":
        return "alert-circle";
      default:
        return "ellipse";
    }
  };

  const getPriorityColor = (p) => {
    switch (p) {
      case "High":
        return "#EF4444";
      case "Medium":
        return "#F59E0B";
      case "Low":
        return "#22C55E";
      default:
        return "#2E7D32";
    }
  };

  const statusColor = getStatusColor(status);
  const priorityColor = getPriorityColor(priority);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { borderLeftColor: statusColor },
        pressed && styles.cardPressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.row}>
        <View style={[styles.iconBox, { backgroundColor: `${statusColor}15` }]}>
          <Ionicons name={getStatusIcon(status)} size={20} color={statusColor} />
        </View>

        <View style={styles.content}>
          <Text style={styles.siteName} numberOfLines={1}>
            {siteName}
          </Text>
          {description ? (
            <Text style={styles.description} numberOfLines={1}>
              {description}
            </Text>
          ) : null}
        </View>

        <View style={styles.rightSection}>
          <View style={[styles.statusBadge, { backgroundColor: `${statusColor}15` }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
          </View>
          {onDelete && (
            <Pressable
              style={({ pressed }) => [styles.deleteButton, pressed && styles.deletePressed]}
              onPress={onDelete}
              hitSlop={8}
            >
              <Ionicons name="trash-outline" size={14} color="#EF4444" />
            </Pressable>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: "#334155",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 1,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  content: {
    flex: 1,
    marginRight: 10,
  },
  siteName: {
    color: "#F8FAFC",
    fontSize: 14,
    fontWeight: "700",
  },
  description: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 2,
  },
  rightSection: {
    alignItems: "flex-end",
    gap: 6,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },
  deleteButton: {
    padding: 4,
    borderRadius: 6,
    backgroundColor: "rgba(239, 68, 68, 0.08)",
  },
  deletePressed: {
    opacity: 0.6,
  },
});
