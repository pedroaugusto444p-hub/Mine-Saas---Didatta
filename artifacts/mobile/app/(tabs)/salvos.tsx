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
import Colors from "@/constants/colors";
import { useMaterials } from "@/context/MaterialsContext";

export default function SalvosScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { savedMateriais } = useMaterials();
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topInset + 12 }]}>
      <Text style={styles.title}>Meus materiais salvos</Text>

      {savedMateriais.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="heart" size={64} color={Colors.border} />
          <Text style={styles.emptyTitle}>Nenhum material salvo ainda</Text>
          <Text style={styles.emptyText}>
            Toque no ❤️ em qualquer atividade para salvar
          </Text>
          <TouchableOpacity
            style={styles.exploreButton}
            onPress={() => router.push("/(tabs)/" as any)}
          >
            <Text style={styles.exploreButtonText}>Explorar materiais</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <Text style={styles.counter}>
            {savedMateriais.length}{" "}
            {savedMateriais.length === 1 ? "material salvo" : "materiais salvos"}
          </Text>
          <FlatList
            data={savedMateriais}
            numColumns={2}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.grid}
            columnWrapperStyle={styles.row}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <MaterialCard material={item} width={160} />
            )}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: "800" as const,
    color: Colors.textPrimary,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  counter: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: "600" as const,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  grid: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: Platform.OS === "web" ? 120 : 100,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 16,
  },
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
    color: Colors.textPrimary,
    marginTop: 20,
    marginBottom: 8,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 28,
  },
  exploreButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  exploreButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: "700" as const,
  },
});
