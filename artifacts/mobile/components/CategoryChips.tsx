import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { useTheme } from "@/context/ThemeContext";

const categories = [
  { label: "Semanais", emoji: "📅" },
  { label: "Letramento", emoji: "✏️" },
  { label: "Sazonais", emoji: "🌈" },
  { label: "Dinâmicas", emoji: "🎮" },
  { label: "Matemática", emoji: "🔢" },
  { label: "Arte", emoji: "🎨" },
];

export default function CategoryChips() {
  const [selected, setSelected] = useState<string | null>(null);
  const { colors } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((cat) => {
        const isSelected = selected === cat.label;
        return (
          <TouchableOpacity
            key={cat.label}
            style={[
              styles.chip,
              { backgroundColor: colors.cardBackground, borderColor: colors.border },
              isSelected && { backgroundColor: colors.primary, borderColor: colors.primary },
            ]}
            onPress={() => setSelected(isSelected ? null : cat.label)}
          >
            <Text style={styles.chipEmoji}>{cat.emoji}</Text>
            <Text style={[styles.chipText, { color: colors.textSecondary }, isSelected && { color: colors.white }]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, gap: 8, paddingBottom: 4 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 24,
    borderWidth: 1.5,
  },
  chipEmoji: { fontSize: 14 },
  chipText: { fontSize: 13, fontWeight: "600" as const },
});
