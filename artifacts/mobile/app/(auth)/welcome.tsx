import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const topInset = Platform.OS === "web" ? 67 : insets.top;
  const bottomInset = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.topSpacer, { height: topInset + 40 }]} />

      <View style={styles.hero}>
        <View style={[styles.emojiCircle, { backgroundColor: `${colors.primary}18` }]}>
          <Text style={styles.emoji}>👩‍🏫</Text>
        </View>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          Olá, Professora!
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Acesse sua conta ou crie uma gratuitamente
        </Text>
      </View>

      <View style={[styles.actions, { paddingBottom: bottomInset + 20 }]}>
        <TouchableOpacity
          style={[styles.primaryBtn, { backgroundColor: colors.primary }]}
          onPress={() => router.push("/(auth)/login")}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryBtnText}>Entrar na minha conta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.outlineBtn,
            { backgroundColor: colors.cardBackground, borderColor: colors.primary },
          ]}
          onPress={() => router.push("/(auth)/register")}
          activeOpacity={0.85}
        >
          <Text style={[styles.outlineBtnText, { color: colors.primary }]}>
            Criar conta grátis
          </Text>
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
          <Text style={[styles.dividerText, { color: colors.textLight }]}>ou</Text>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
        </View>

        <TouchableOpacity
          style={[
            styles.googleBtn,
            { backgroundColor: colors.cardBackground, borderColor: colors.border },
          ]}
          activeOpacity={0.85}
        >
          <Text style={styles.googleIcon}>G</Text>
          <Text style={[styles.googleText, { color: colors.textPrimary }]}>
            Continuar com Google
          </Text>
        </TouchableOpacity>

        <Text style={[styles.terms, { color: colors.textLight }]}>
          Ao entrar, você concorda com os Termos de Uso
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topSpacer: {},
  hero: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32 },
  emojiCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  emoji: { fontSize: 60 },
  title: {
    fontSize: 28,
    fontWeight: "800" as const,
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  actions: { paddingHorizontal: 24, gap: 14 },
  primaryBtn: {
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  primaryBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" as const },
  outlineBtn: {
    height: 56,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  outlineBtnText: { fontSize: 16, fontWeight: "700" as const },
  dividerRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 13, fontWeight: "600" as const },
  googleBtn: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1.5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: "800" as const,
    color: "#4285F4",
    fontFamily: "sans-serif",
  },
  googleText: { fontSize: 15, fontWeight: "600" as const },
  terms: { fontSize: 12, textAlign: "center", marginTop: 4, marginBottom: 8 },
});
