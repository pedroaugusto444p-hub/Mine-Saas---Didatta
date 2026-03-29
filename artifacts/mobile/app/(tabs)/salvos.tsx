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
import { useMaterials } from "@/context/MaterialsContext";
import { useTheme } from "@/context/ThemeContext";

export default function SalvosScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { savedMateriais } = useMaterials();
  const { colors } = useTheme();
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topInset + 12 }]}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>
        Meus materiais salvos
      </Text>

      {savedMateriais.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="heart" size={64} color={colors.border} />
          <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
            Nenhum material salvo ainda
          </Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Toque no ❤️ em qualquer atividade para salvar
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
            {savedMateriais.length}{" "}
            {savedMateriais.length === 1 ? "material salvo" : "materiais salvos"}
          </Text>
          <FlatList
            data={savedMateriais}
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
  title: {
    fontSize: 24,
    fontWeight: "800" as const,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  counter: {
    fontSize: 14,
    fontWeight: "600" as const,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  grid: { paddingHorizontal: 20, paddingTop: 4 },
  row: { justifyContent: "space-between", marginBottom: 16 },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingBottom: 80,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    marginTop: 20,
    marginBottom: 8,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 28,
  },
  exploreButton: {
    borderRadius: 14,
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  exploreButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700" as const,
  },
});
