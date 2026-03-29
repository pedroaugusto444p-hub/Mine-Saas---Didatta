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
import { useTheme } from "@/context/ThemeContext";

const SECOES = [
  {
    emoji: "📘",
    titulo: "O que é a BNCC?",
    texto:
      "A Base Nacional Comum Curricular (BNCC) é um documento de caráter normativo que define o conjunto orgânico e progressivo de aprendizagens essenciais que todos os alunos devem desenvolver ao longo das etapas e modalidades da Educação Básica.",
  },
  {
    emoji: "🎯",
    titulo: "Campos de Experiência",
    texto:
      "Na Educação Infantil, a BNCC organiza o currículo em 5 Campos de Experiência:\n\n• EO — Eu e o Outro\n• EF — Escuta, Fala, Pensamento e Imaginação\n• TS — Traços, Sons, Cores e Formas\n• ETS — Espaço, Tempo, Quantidades, Relações e Transformações\n• CG — Corpo, Gestos e Movimentos",
  },
  {
    emoji: "📅",
    titulo: "Faixas Etárias",
    texto:
      "A BNCC para Educação Infantil organiza as aprendizagens em três grupos:\n\n• Bebês: 0 a 1 ano e 6 meses\n• Crianças bem pequenas: 1 ano e 7 meses a 3 anos e 11 meses\n• Crianças pequenas: 4 anos a 5 anos e 11 meses",
  },
  {
    emoji: "🔢",
    titulo: "Código BNCC",
    texto:
      "Cada objetivo de aprendizagem tem um código único. Por exemplo:\n\nEI03EO01\n• EI = Educação Infantil\n• 03 = Faixa etária (crianças pequenas)\n• EO = Campo de Experiência\n• 01 = Número do objetivo",
  },
  {
    emoji: "✅",
    titulo: "Por que usar o Edu BNCC?",
    texto:
      "O Edu BNCC ajuda professoras da Educação Infantil a encontrar planos de aula alinhados com os objetivos da BNCC, facilitando o planejamento pedagógico e garantindo que as atividades atendam às diretrizes curriculares nacionais.",
  },
];

export default function SobreBnccScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 12, borderBottomColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: colors.cardBackground }]}
          onPress={() => router.back()}
        >
          <Feather name="arrow-left" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Sobre a BNCC</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Platform.OS === "web" ? 120 : 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.heroBanner, { backgroundColor: `${colors.primary}15` }]}>
          <Text style={styles.heroEmoji}>📚</Text>
          <Text style={[styles.heroTitle, { color: colors.primary }]}>Base Nacional Comum Curricular</Text>
          <Text style={[styles.heroSub, { color: colors.textSecondary }]}>
            Entenda como o Edu BNCC se conecta com o currículo nacional
          </Text>
        </View>

        {SECOES.map((secao, idx) => (
          <View
            key={idx}
            style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardEmoji}>{secao.emoji}</Text>
              <Text style={[styles.cardTitulo, { color: colors.textPrimary }]}>{secao.titulo}</Text>
            </View>
            <Text style={[styles.cardTexto, { color: colors.textSecondary }]}>{secao.texto}</Text>
          </View>
        ))}

        <View style={[styles.linkCard, { backgroundColor: colors.primary }]}>
          <Feather name="external-link" size={20} color="#FFFFFF" />
          <View style={styles.linkCardText}>
            <Text style={styles.linkCardTitle}>Documentação oficial</Text>
            <Text style={styles.linkCardSub}>basenacionalcomum.mec.gov.br</Text>
          </View>
        </View>
      </ScrollView>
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
  content: { paddingHorizontal: 20, paddingTop: 20, gap: 16 },
  heroBanner: {
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 4,
  },
  heroEmoji: { fontSize: 48, marginBottom: 12 },
  heroTitle: { fontSize: 18, fontWeight: "800" as const, textAlign: "center", marginBottom: 8 },
  heroSub: { fontSize: 13, textAlign: "center", lineHeight: 20 },
  card: {
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  cardEmoji: { fontSize: 24 },
  cardTitulo: { fontSize: 16, fontWeight: "700" as const, flex: 1 },
  cardTexto: { fontSize: 14, lineHeight: 22 },
  linkCard: {
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  linkCardText: { flex: 1 },
  linkCardTitle: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" as const },
  linkCardSub: { color: "rgba(255,255,255,0.75)", fontSize: 12, marginTop: 2 },
});
