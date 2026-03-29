import { Feather } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MaterialCard from "@/components/MaterialCard";
import { useMaterials } from "@/context/MaterialsContext";
import { useTheme } from "@/context/ThemeContext";
import { CAMPOS_EXPERIENCIA, CATEGORIAS } from "@/data/materiais";

export default function BuscarScreen() {
  const insets = useSafeAreaInsets();
  const { materiais } = useMaterials();
  const { colors } = useTheme();
  const [query, setQuery] = useState("");
  const [selectedCampo, setSelectedCampo] = useState<string | null>(null);
  const [selectedCat, setSelectedCat] = useState<string>("Todos");

  const filtered = useMemo(() => {
    return materiais.filter((m) => {
      const q = query.toLowerCase();
      const matchQuery =
        !q ||
        m.titulo.toLowerCase().includes(q) ||
        m.codigoBncc.toLowerCase().includes(q) ||
        m.categoria.toLowerCase().includes(q);
      const matchCampo = !selectedCampo || m.campoBncc === selectedCampo;
      const matchCat = selectedCat === "Todos" || m.categoria === selectedCat;
      return matchQuery && matchCampo && matchCat;
    });
  }, [materiais, query, selectedCampo, selectedCat]);

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topInset + 12 }]}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Buscar material</Text>

      <View style={[styles.searchBar, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
        <Feather name="search" size={18} color={colors.textLight} />
        <TextInput
          style={[styles.input, { color: colors.textPrimary }]}
          placeholder="Ex: vogais, família, coordenação motora..."
          placeholderTextColor={colors.textLight}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery("")}>
            <Feather name="x" size={18} color={colors.textLight} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersRow}
        style={styles.filtersScroll}
      >
        <Text style={[styles.filterLabel, { color: colors.textSecondary }]}>Campo BNCC:</Text>
        {CAMPOS_EXPERIENCIA.map((campo) => {
          const isSelected = selectedCampo === campo.short;
          return (
            <TouchableOpacity
              key={campo.short}
              style={[
                styles.chip,
                { backgroundColor: colors.cardBackground, borderColor: colors.border },
                isSelected && { backgroundColor: colors.primary, borderColor: colors.primary },
              ]}
              onPress={() => setSelectedCampo(isSelected ? null : campo.short)}
            >
              <Text style={[styles.chipText, { color: colors.textSecondary }, isSelected && { color: colors.white }]}>
                {campo.short} · {campo.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersRow}
        style={styles.filtersScroll}
      >
        {CATEGORIAS.map((cat) => {
          const isSelected = selectedCat === cat.label;
          return (
            <TouchableOpacity
              key={cat.label}
              style={[
                styles.chip,
                { backgroundColor: colors.cardBackground, borderColor: colors.border },
                isSelected && { backgroundColor: colors.primary, borderColor: colors.primary },
              ]}
              onPress={() => setSelectedCat(cat.label)}
            >
              <Text style={styles.chipEmoji}>{cat.emoji}</Text>
              <Text style={[styles.chipText, { color: colors.textSecondary }, isSelected && { color: colors.white }]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>Nenhum material encontrado</Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Tente buscar por outro termo ou código BNCC
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[styles.grid, { paddingBottom: Platform.OS === "web" ? 120 : 100 }]}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => <MaterialCard material={item} width={160} />}
        />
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
    marginBottom: 14,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginHorizontal: 20,
    marginBottom: 14,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderWidth: 1,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  input: { flex: 1, fontSize: 14 },
  filtersScroll: { marginBottom: 10 },
  filtersRow: { paddingHorizontal: 20, gap: 8, alignItems: "center" },
  filterLabel: { fontSize: 12, fontWeight: "700" as const, marginRight: 4 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  chipEmoji: { fontSize: 12 },
  chipText: { fontSize: 12, fontWeight: "600" as const },
  grid: { paddingHorizontal: 20, paddingTop: 8 },
  row: { justifyContent: "space-between", marginBottom: 16 },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: "700" as const, marginBottom: 8, textAlign: "center" },
  emptyText: { fontSize: 14, textAlign: "center", lineHeight: 20 },
});
