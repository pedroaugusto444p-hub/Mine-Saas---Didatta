import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CategoryChips from "@/components/CategoryChips";
import HeroBanner from "@/components/HeroBanner";
import HorizontalCarousel from "@/components/HorizontalCarousel";
import TrailCard from "@/components/TrailCard";
import { useMaterials } from "@/context/MaterialsContext";
import { useTheme } from "@/context/ThemeContext";

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { materiais } = useMaterials();
  const { colors, isDark, toggleTheme } = useTheme();

  const planejamentos = materiais.filter((m) => m.categoria === "Planejamentos");
  const novidades = materiais.filter((m) =>
    ["Letramento", "Sazonais"].includes(m.categoria)
  );
  const sazonais = materiais.filter((m) => m.categoria === "Sazonais");
  const dinamicas = materiais.filter((m) => m.categoria === "Dinâmicas");

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Platform.OS === "web" ? 120 : 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.header, { paddingTop: topInset + 12 }]}>
        <Text style={[styles.logo, { color: colors.primary }]}>✨ Edu BNCC</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={toggleTheme}
          >
            <Feather
              name={isDark ? "sun" : "moon"}
              size={20}
              color={isDark ? colors.accent2 : colors.textPrimary}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
          >
            <Feather name="bell" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.greeting}>
        <Text style={[styles.greetingText, { color: colors.textPrimary }]}>
          Olá, Professora! 👋
        </Text>
        <Text style={[styles.greetingSubtitle, { color: colors.textSecondary }]}>
          O que você vai trabalhar hoje?
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.searchBar, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
        onPress={() => router.push("/(tabs)/buscar" as any)}
      >
        <Feather name="search" size={18} color={colors.textLight} />
        <Text style={[styles.searchPlaceholder, { color: colors.textLight }]}>
          Buscar atividade, código BNCC...
        </Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <HeroBanner />
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
          Categorias
        </Text>
        <CategoryChips />
      </View>

      <HorizontalCarousel
        title="Planejamentos Semanais"
        items={planejamentos}
        onSeeAll={() => router.push("/(tabs)/buscar" as any)}
      />

      <HorizontalCarousel
        title="Novidades desta semana"
        items={novidades}
        onSeeAll={() => router.push("/(tabs)/buscar" as any)}
      />

      <HorizontalCarousel
        title="Projetos Sazonais"
        items={sazonais}
        onSeeAll={() => router.push("/(tabs)/buscar" as any)}
      />

      <HorizontalCarousel
        title="Dinâmicas Rápidas"
        items={dinamicas}
        onSeeAll={() => router.push("/(tabs)/buscar" as any)}
      />

      <View style={styles.section}>
        <Text
          style={[styles.sectionLabel, { color: colors.textPrimary, paddingHorizontal: 20, marginBottom: 12 }]}
        >
          Trilha em Destaque
        </Text>
        <TrailCard />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {},
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  logo: {
    fontSize: 20,
    fontWeight: "800" as const,
  },
  headerActions: {
    flexDirection: "row",
    gap: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  greeting: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  greetingText: {
    fontSize: 24,
    fontWeight: "800" as const,
    marginBottom: 4,
  },
  greetingSubtitle: {
    fontSize: 15,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginHorizontal: 20,
    marginBottom: 20,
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
  searchPlaceholder: {
    fontSize: 14,
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: "700" as const,
    marginBottom: 12,
  },
});
