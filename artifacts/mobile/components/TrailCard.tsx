import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Colors from "@/constants/colors";

export default function TrailCard() {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.badge}>TRILHA</Text>
        <Text style={styles.progress}>3 de 8 atividades</Text>
      </View>
      <Text style={styles.title}>✏️ Leitura Destravada</Text>
      <Text style={styles.subtitle}>
        Trilha de alfabetização alinhada à BNCC para pré-escola
      </Text>
      <View style={styles.progressBar}>
        <View style={styles.progressFill} />
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Continuar trilha →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    backgroundColor: Colors.primary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.25)",
    color: Colors.white,
    fontSize: 10,
    fontWeight: "800" as const,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  progress: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
    fontWeight: "600" as const,
  },
  title: {
    fontSize: 20,
    fontWeight: "800" as const,
    color: Colors.white,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 14,
    lineHeight: 18,
  },
  progressBar: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 3,
    marginBottom: 16,
  },
  progressFill: {
    width: "37.5%",
    height: 6,
    backgroundColor: Colors.accent2,
    borderRadius: 3,
  },
  button: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: "700" as const,
  },
});
