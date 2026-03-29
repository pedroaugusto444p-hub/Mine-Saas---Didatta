import { Feather } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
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
import { useDownloads } from "@/context/DownloadsContext";
import { useMaterials } from "@/context/MaterialsContext";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/context/ToastContext";

const CAMPO_LABELS: Record<string, string> = {
  EO: "Eu e o Outro",
  EF: "Escuta, Fala, Pensamento e Imaginação",
  TS: "Traços, Sons, Cores e Formas",
  ETS: "Espaço, Tempo, Quantidades, Relações e Transformações",
  CG: "Corpo, Gestos e Movimentos",
  QF: "Espaço, Tempo, Quantidades, Relações e Transformações",
};

export default function MaterialDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { materiais, toggleSave, isSaved } = useMaterials();
  const { registrarDownload, isDownloaded } = useDownloads();
  const { showToast } = useToast();
  const { colors } = useTheme();

  const material = materiais.find((m) => m.id === id);
  if (!material) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.textPrimary }}>Material não encontrado</Text>
      </View>
    );
  }

  const saved = isSaved(material.id);
  const categoryColor =
    colors.categoryColors[material.categoria] ?? {
      start: material.corFundo,
      end: material.corFundo,
    };
  const campoLabel = CAMPO_LABELS[material.campoBncc] ?? material.campoBncc;

  const handleCopyCode = async () => {
    await Clipboard.setStringAsync(material.codigoBncc);
    showToast("Código BNCC copiado! 📋");
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDownload = async () => {
    await registrarDownload(material.id);
    showToast("PDF baixado com sucesso! 📄");
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.navBar, { paddingTop: topInset }]}>
        <TouchableOpacity
          style={[styles.navBtn, { backgroundColor: `${colors.cardBackground}F0` }]}
          onPress={() => router.back()}
        >
          <Feather name="arrow-left" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navBtn, { backgroundColor: `${colors.cardBackground}F0` }]}
          onPress={() => {
            toggleSave(material.id);
            Haptics.selectionAsync();
          }}
        >
          <Feather
            name="heart"
            size={22}
            color={saved ? colors.secondary : colors.textPrimary}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: Platform.OS === "web" ? 120 : 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.hero, { backgroundColor: categoryColor.start, paddingTop: topInset + 56 }]}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>{material.campoBncc}</Text>
          </View>
          <Text style={styles.heroEmoji}>{material.emoji}</Text>
        </View>

        <View style={styles.body}>
          <Text style={[styles.materialTitle, { color: colors.textPrimary }]}>{material.titulo}</Text>

          <View style={[styles.bnccCard, { backgroundColor: colors.cardBackground, borderLeftColor: colors.primary }]}>
            <View style={styles.bnccCardInner}>
              <Text style={[styles.bnccLabel, { color: colors.textLight }]}>Código BNCC</Text>
              <View style={styles.bnccRow}>
                <Text style={[styles.bnccCode, { color: colors.primary }]}>{material.codigoBncc}</Text>
                <TouchableOpacity
                  style={[styles.copyBtn, { backgroundColor: `${colors.primary}18` }]}
                  onPress={handleCopyCode}
                >
                  <Feather name="copy" size={14} color={colors.primary} />
                  <Text style={[styles.copyBtnText, { color: colors.primary }]}>Copiar</Text>
                </TouchableOpacity>
              </View>
              <Text style={[styles.bnccDesc, { color: colors.textSecondary }]}>{material.descricaoBncc}</Text>
              <View style={styles.campoRow}>
                <Text style={[styles.campoLabel, { color: colors.textLight }]}>Campo de experiência: </Text>
                <Text style={[styles.campoValue, { color: colors.textPrimary }]}>{campoLabel}</Text>
              </View>
            </View>
          </View>

          <View style={styles.pillsRow}>
            {[
              { icon: "clock" as const, text: material.tempoEstimado },
              { emoji: "👶", text: material.faixaEtaria },
              { icon: "tag" as const, text: material.categoria },
            ].map((pill, i) => (
              <View key={i} style={[styles.pill, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
                {pill.icon && <Feather name={pill.icon} size={14} color={colors.primary} />}
                {pill.emoji && <Text style={styles.pillEmoji}>{pill.emoji}</Text>}
                <Text style={[styles.pillText, { color: colors.textPrimary }]}>{pill.text}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.blockTitle, { color: colors.textPrimary }]}>Como aplicar</Text>
          <View style={styles.stepsList}>
            {material.passos.map((passo, idx) => (
              <View key={idx} style={[styles.step, { backgroundColor: colors.cardBackground }]}>
                <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                  <Text style={styles.stepNumberText}>{idx + 1}</Text>
                </View>
                <Text style={[styles.stepText, { color: colors.textPrimary }]}>{passo}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.blockTitle, { color: colors.textPrimary }]}>Materiais necessários</Text>
          <View style={styles.materialsList}>
            {material.materiaisNecessarios.map((mat, idx) => (
              <View key={idx} style={[styles.materialChip, { backgroundColor: `${colors.primary}18` }]}>
                <Text style={[styles.materialChipText, { color: colors.primary }]}>{mat}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 16,
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.downloadButton, { backgroundColor: isDownloaded(material.id) ? colors.success ?? "#22C55E" : colors.primary }]}
          onPress={handleDownload}
        >
          <Feather name={isDownloaded(material.id) ? "check" : "download"} size={20} color="#FFFFFF" />
          <Text style={styles.downloadButtonText}>
            {isDownloaded(material.id) ? "Já baixado — baixar novamente" : "Baixar PDF gratuitamente"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center" },
  navBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
    zIndex: 10,
  },
  navBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  scroll: { flex: 1 },
  scrollContent: {},
  hero: { height: 220, alignItems: "center", justifyContent: "center", position: "relative" },
  heroBadge: {
    position: "absolute",
    top: 70,
    left: 20,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  heroBadgeText: { color: "#FFFFFF", fontSize: 13, fontWeight: "700" as const },
  heroEmoji: { fontSize: 72, marginTop: 16 },
  body: { paddingHorizontal: 20, paddingTop: 20 },
  materialTitle: { fontSize: 22, fontWeight: "800" as const, marginBottom: 16, lineHeight: 28 },
  bnccCard: {
    borderRadius: 16,
    borderLeftWidth: 4,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  bnccCardInner: { padding: 16 },
  bnccLabel: { fontSize: 11, fontWeight: "700" as const, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 },
  bnccRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 },
  bnccCode: { fontSize: 22, fontWeight: "800" as const },
  copyBtn: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  copyBtnText: { fontSize: 12, fontWeight: "700" as const },
  bnccDesc: { fontSize: 13, lineHeight: 18, marginBottom: 10 },
  campoRow: { flexDirection: "row", flexWrap: "wrap" },
  campoLabel: { fontSize: 12, fontWeight: "600" as const },
  campoValue: { fontSize: 12, fontWeight: "700" as const, flex: 1 },
  pillsRow: { flexDirection: "row", gap: 8, marginBottom: 24, flexWrap: "wrap" },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
  },
  pillEmoji: { fontSize: 14 },
  pillText: { fontSize: 12, fontWeight: "600" as const },
  blockTitle: { fontSize: 18, fontWeight: "700" as const, marginBottom: 14 },
  stepsList: { gap: 12, marginBottom: 24 },
  step: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    borderRadius: 14,
    padding: 14,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 1,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  stepNumberText: { color: "#FFFFFF", fontSize: 13, fontWeight: "700" as const },
  stepText: { flex: 1, fontSize: 14, lineHeight: 20 },
  materialsList: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 24 },
  materialChip: { borderRadius: 12, paddingHorizontal: 12, paddingVertical: 7 },
  materialChipText: { fontSize: 13, fontWeight: "600" as const },
  footer: { paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1 },
  downloadButton: {
    borderRadius: 16,
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  downloadButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" as const },
});
