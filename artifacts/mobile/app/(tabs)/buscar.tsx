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
import Colors from "@/constants/colors";
import { useMaterials } from "@/context/MaterialsContext";
import { CAMPOS_EXPERIENCIA, CATEGORIAS } from "@/data/materiais";

export default function BuscarScreen() {
  const insets = useSafeAreaInsets();
  const { materiais } = useMaterials();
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
    <View style={[styles.container, { paddingTop: topInset + 12 }]}>
      <Text style={styles.title}>Buscar material</Text>

      <View style={styles.searchBar}>
        <Feather name="search" size={18} color={Colors.textLight} />
        <TextInput
          style={styles.input}
          placeholder="Ex: vogais, família, coordenação motora..."
          placeholderTextColor={Colors.textLight}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery("")}>
            <Feather name="x" size={18} color={Colors.textLight} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersRow}
        style={styles.filtersScroll}
      >
        <Text style={styles.filterLabel}>Campo BNCC:</Text>
        {CAMPOS_EXPERIENCIA.map((campo) => {
          const isSelected = selectedCampo === campo.short;
          return (
            <TouchableOpacity
              key={campo.short}
              style={[styles.chip, isSelected && styles.chipSelected]}
              onPress={() =>
                setSelectedCampo(isSelected ? null : campo.short)
              }
            >
              <Text
                style={[styles.chipText, isSelected && styles.chipTextSelected]}
              >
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
              style={[styles.chip, isSelected && styles.chipSelected]}
              onPress={() => setSelectedCat(cat.label)}
            >
              <Text style={styles.chipEmoji}>{cat.emoji}</Text>
              <Text
                style={[styles.chipText, isSelected && styles.chipTextSelected]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={styles.emptyTitle}>Nenhum material encontrado</Text>
          <Text style={styles.emptyText}>
            Tente buscar por outro termo ou código BNCC
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <MaterialCard material={item} width={160} />
          )}
        />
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
    marginBottom: 14,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginHorizontal: 20,
    marginBottom: 14,
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  filtersScroll: {
    marginBottom: 10,
  },
  filtersRow: {
    paddingHorizontal: 20,
    gap: 8,
    alignItems: "center",
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: "700" as const,
    color: Colors.textSecondary,
    marginRight: 4,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: Colors.cardBackground,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  chipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipEmoji: {
    fontSize: 12,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600" as const,
    color: Colors.textSecondary,
  },
  chipTextSelected: {
    color: Colors.white,
  },
  grid: {
    paddingHorizontal: 20,
    paddingTop: 8,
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
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
});
