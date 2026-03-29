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
import Colors from "@/constants/colors";
import { useMaterials } from "@/context/MaterialsContext";

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { materiais } = useMaterials();

  const planejamentos = materiais.filter((m) => m.categoria === "Planejamentos");
  const novidades = materiais.filter((m) =>
    ["Letramento", "Sazonais"].includes(m.categoria)
  );
  const sazonais = materiais.filter((m) => m.categoria === "Sazonais");
  const dinamicas = materiais.filter((m) => m.categoria === "Dinâmicas");

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Platform.OS === "web" ? 120 : 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.header, { paddingTop: topInset + 12 }]}>
        <View>
          <Text style={styles.logo}>✨ Edu BNCC</Text>
        </View>
        <TouchableOpacity style={styles.bellButton}>
          <Feather name="bell" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.greeting}>
        <Text style={styles.greetingText}>Olá, Professora! 👋</Text>
        <Text style={styles.greetingSubtitle}>O que você vai trabalhar hoje?</Text>
      </View>

      <TouchableOpacity
        style={styles.searchBar}
        onPress={() => router.push("/(tabs)/buscar" as any)}
      >
        <Feather name="search" size={18} color={Colors.textLight} />
        <Text style={styles.searchPlaceholder}>
          Buscar atividade, código BNCC...
        </Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <HeroBanner />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Categorias</Text>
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
        <Text style={[styles.sectionLabel, { paddingHorizontal: 20, marginBottom: 12 }]}>
          Trilha em Destaque
        </Text>
        <TrailCard />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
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
    color: Colors.primary,
  },
  bellButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.cardBackground,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.primary,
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
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  greetingSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginHorizontal: 20,
    marginBottom: 20,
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
  searchPlaceholder: {
    fontSize: 14,
    color: Colors.textLight,
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
});
