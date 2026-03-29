import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MaterialCard from "@/components/MaterialCard";
import { useDownloads } from "@/context/DownloadsContext";
import { useMaterials } from "@/context/MaterialsContext";
import { useTheme } from "@/context/ThemeContext";

export default function DownloadsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { materiais } = useMaterials();
  const { downloadedIds } = useDownloads();
  const { colors } = useTheme();
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const downloadedMateriais = materiais.filter((m) => downloadedIds.includes(m.id));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 12, borderBottomColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: colors.cardBackground }]}
          onPress={() => router.back()}
        >
          <Feather name="arrow-left" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Meus downloads</Text>
        <View style={styles.backBtn} />
      </View>

      {downloadedMateriais.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="download" size={64} color={colors.border} />
          <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
            Nenhum download ainda
          </Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Baixe um PDF em qualquer material e ele aparecerá aqui
          </Text>
          <TouchableOpacity
            style={[styles.exploreButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push("/(tabs)/" as any)}
          >
            <Text style={styles.exploreButtonText}>Explorar materiais</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <Text style={[styles.counter, { color: colors.textSecondary }]}>
            {downloadedMateriais.length}{" "}
            {downloadedMateriais.length === 1 ? "material baixado" : "materiais baixados"}
          </Text>
          <FlatList
            data={downloadedMateriais}
            numColumns={2}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[styles.grid, { paddingBottom: Platform.OS === "web" ? 120 : 100 }]}
            columnWrapperStyle={styles.row}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => <MaterialCard material={item} width={160} />}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  backBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 20, fontWeight: "800" as const },
  counter: { fontSize: 14, fontWeight: "600" as const, paddingHorizontal: 20, marginVertical: 16 },
  grid: { paddingHorizontal: 20, paddingTop: 4 },
  row: { justifyContent: "space-between", marginBottom: 16 },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingBottom: 80,
  },
  emptyTitle: { fontSize: 18, fontWeight: "700" as const, marginTop: 20, marginBottom: 8, textAlign: "center" },
  emptyText: { fontSize: 14, textAlign: "center", lineHeight: 20, marginBottom: 28 },
  exploreButton: { borderRadius: 14, paddingHorizontal: 28, paddingVertical: 14 },
  exploreButtonText: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" as const },
});
