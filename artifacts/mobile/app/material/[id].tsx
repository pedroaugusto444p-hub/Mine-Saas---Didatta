import { Feather } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useMaterials } from "@/context/MaterialsContext";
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
  const { showToast } = useToast();

  const material = materiais.find((m) => m.id === id);
  if (!material) {
    return (
      <View style={styles.notFound}>
        <Text>Material não encontrado</Text>
      </View>
    );
  }

  const saved = isSaved(material.id);
  const categoryColor =
    Colors.categoryColors[material.categoria] ?? {
      start: material.corFundo,
      end: material.corFundo,
    };
  const campoLabel = CAMPO_LABELS[material.campoBncc] ?? material.campoBncc;

  const handleCopyCode = async () => {
    await Clipboard.setStringAsync(material.codigoBncc);
    showToast("Código BNCC copiado! 📋");
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDownload = () => {
    showToast("PDF baixado com sucesso! 📄");
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={styles.root}>
      <View style={[styles.navBar, { paddingTop: topInset }]}>
        <TouchableOpacity
          style={styles.navBtn}
          onPress={() => router.back()}
        >
          <Feather name="arrow-left" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navBtn}
          onPress={() => {
            toggleSave(material.id);
            Haptics.selectionAsync();
          }}
        >
          <Feather
            name="heart"
            size={22}
            color={saved ? Colors.secondary : Colors.textPrimary}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Platform.OS === "web" ? 120 : 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.hero,
            { backgroundColor: categoryColor.start, paddingTop: topInset + 56 },
          ]}
        >
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>{material.campoBncc}</Text>
          </View>
          <Text style={styles.heroEmoji}>{material.emoji}</Text>
        </View>

        <View style={styles.body}>
          <Text style={styles.materialTitle}>{material.titulo}</Text>

          <View style={styles.bnccCard}>
            <View style={styles.bnccCardInner}>
              <Text style={styles.bnccLabel}>Código BNCC</Text>
              <View style={styles.bnccRow}>
                <Text style={styles.bnccCode}>{material.codigoBncc}</Text>
                <TouchableOpacity
                  style={styles.copyBtn}
                  onPress={handleCopyCode}
                >
                  <Feather name="copy" size={14} color={Colors.primary} />
                  <Text style={styles.copyBtnText}>Copiar</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.bnccDesc}>{material.descricaoBncc}</Text>
              <View style={styles.campoRow}>
                <Text style={styles.campoLabel}>Campo de experiência: </Text>
                <Text style={styles.campoValue}>{campoLabel}</Text>
              </View>
            </View>
          </View>

          <View style={styles.pillsRow}>
            <View style={styles.pill}>
              <Feather name="clock" size={14} color={Colors.primary} />
              <Text style={styles.pillText}>{material.tempoEstimado}</Text>
            </View>
            <View style={styles.pill}>
              <Text style={styles.pillEmoji}>👶</Text>
              <Text style={styles.pillText}>{material.faixaEtaria}</Text>
            </View>
            <View style={styles.pill}>
              <Feather name="tag" size={14} color={Colors.primary} />
              <Text style={styles.pillText}>{material.categoria}</Text>
            </View>
          </View>

          <Text style={styles.blockTitle}>Como aplicar</Text>
          <View style={styles.stepsList}>
            {material.passos.map((passo, idx) => (
              <View key={idx} style={styles.step}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{idx + 1}</Text>
                </View>
                <Text style={styles.stepText}>{passo}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.blockTitle}>Materiais necessários</Text>
          <View style={styles.materialsList}>
            {material.materiaisNecessarios.map((mat, idx) => (
              <View key={idx} style={styles.materialChip}>
                <Text style={styles.materialChipText}>{mat}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            paddingBottom:
              Platform.OS === "web" ? 34 : insets.bottom + 16,
          },
        ]}
      >
        <TouchableOpacity style={styles.downloadButton} onPress={handleDownload}>
          <Feather name="download" size={20} color={Colors.white} />
          <Text style={styles.downloadButtonText}>
            Baixar PDF gratuitamente
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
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
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {},
  hero: {
    height: 220,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  heroBadge: {
    position: "absolute",
    top: 70,
    left: 20,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  heroBadgeText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: "700" as const,
  },
  heroEmoji: {
    fontSize: 72,
    marginTop: 16,
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  materialTitle: {
    fontSize: 22,
    fontWeight: "800" as const,
    color: Colors.textPrimary,
    marginBottom: 16,
    lineHeight: 28,
  },
  bnccCard: {
    borderRadius: 16,
    backgroundColor: Colors.cardBackground,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  bnccCardInner: {
    padding: 16,
  },
  bnccLabel: {
    fontSize: 11,
    color: Colors.textLight,
    fontWeight: "700" as const,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  bnccRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  bnccCode: {
    fontSize: 22,
    fontWeight: "800" as const,
    color: Colors.primary,
  },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(108,99,255,0.1)",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  copyBtnText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: "700" as const,
  },
  bnccDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: 10,
  },
  campoRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  campoLabel: {
    fontSize: 12,
    color: Colors.textLight,
    fontWeight: "600" as const,
  },
  campoValue: {
    fontSize: 12,
    color: Colors.textPrimary,
    fontWeight: "700" as const,
    flex: 1,
  },
  pillsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 24,
    flexWrap: "wrap",
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.cardBackground,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pillEmoji: {
    fontSize: 14,
  },
  pillText: {
    fontSize: 12,
    color: Colors.textPrimary,
    fontWeight: "600" as const,
  },
  blockTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  stepsList: {
    gap: 12,
    marginBottom: 24,
  },
  step: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 14,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 1,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  stepNumberText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: "700" as const,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  materialsList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 24,
  },
  materialChip: {
    backgroundColor: "rgba(108,99,255,0.1)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  materialChipText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: "600" as const,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  downloadButton: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  downloadButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700" as const,
  },
});
