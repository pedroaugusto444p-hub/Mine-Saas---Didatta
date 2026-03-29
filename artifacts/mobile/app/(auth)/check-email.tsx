import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AuthButton from "@/components/auth/AuthButton";
import { useTheme } from "@/context/ThemeContext";

export default function CheckEmailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { email } = useLocalSearchParams<{ email: string }>();
  const [countdown, setCountdown] = useState(60);
  const topInset = Platform.OS === "web" ? 67 : insets.top;
  const bottomInset = Platform.OS === "web" ? 34 : insets.bottom;

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: topInset + 20,
          paddingBottom: bottomInset + 20,
        },
      ]}
    >
      <View style={styles.content}>
        <View style={[styles.emojiCircle, { backgroundColor: "#E1F5EE" }]}>
          <Text style={styles.emoji}>✉️</Text>
        </View>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Verifique seu e-mail!</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Enviamos um link de recuperação para{"\n"}
          <Text style={{ color: colors.primary, fontWeight: "700" as const }}>{email}</Text>
        </Text>
        <Text style={[styles.tip, { color: colors.textLight }]}>
          Não esqueça de verificar a pasta de spam caso não encontre o e-mail.
        </Text>
      </View>

      <View style={styles.actions}>
        <AuthButton
          title="Já redefiní minha senha — Entrar"
          onPress={() => router.push({ pathname: "/(auth)/reset-password", params: { email } })}
        />

        <View style={styles.resendRow}>
          {countdown > 0 ? (
            <Text style={[styles.resendText, { color: colors.textLight }]}>
              Reenviar e-mail em {countdown}s
            </Text>
          ) : (
            <TouchableOpacity onPress={() => setCountdown(60)}>
              <Text style={[styles.resendLink, { color: colors.primary }]}>Reenviar e-mail</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[styles.backLink, { color: colors.textSecondary }]}>Não recebi o e-mail</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 28 },
  content: { flex: 1, alignItems: "center", justifyContent: "center" },
  emojiCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  emoji: { fontSize: 56 },
  title: { fontSize: 26, fontWeight: "800" as const, textAlign: "center", marginBottom: 14 },
  subtitle: { fontSize: 15, textAlign: "center", lineHeight: 22, marginBottom: 16 },
  tip: { fontSize: 13, textAlign: "center", lineHeight: 18 },
  actions: { gap: 16 },
  resendRow: { alignItems: "center" },
  resendText: { fontSize: 13 },
  resendLink: { fontSize: 13, fontWeight: "700" as const },
  backLink: { fontSize: 14, textAlign: "center", fontWeight: "500" as const },
});
