import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AuthButton from "@/components/auth/AuthButton";
import AuthInput from "@/components/auth/AuthInput";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/context/ToastContext";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { recuperarSenha } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const handleSend = async () => {
    if (!email.trim()) { setEmailError("Informe seu e-mail"); return; }
    if (!email.includes("@") || !email.includes(".")) { setEmailError("E-mail inválido"); return; }
    setEmailError("");
    setLoading(true);
    const result = await recuperarSenha(email.trim());
    setLoading(false);
    if (!result.sucesso) {
      showToast("❌ " + (result.erro ?? "E-mail não encontrado"));
    } else {
      router.push({ pathname: "/(auth)/check-email", params: { email: email.trim() } });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topInset + 8 }]}>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: colors.cardBackground }]}
          onPress={() => router.back()}
        >
          <Feather name="arrow-left" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Recuperar senha</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 40 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroSection}>
          <View style={[styles.emojiCircle, { backgroundColor: `${colors.primary}18` }]}>
            <Text style={styles.emoji}>🔐</Text>
          </View>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Esqueceu sua senha?</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Informe seu e-mail cadastrado e enviaremos um link para criar uma nova senha.
          </Text>
        </View>

        <AuthInput
          label="E-mail"
          icon="mail"
          value={email}
          onChangeText={setEmail}
          error={emailError}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="seu@email.com"
        />

        <AuthButton
          title="Enviar link de recuperação"
          loadingTitle="Enviando..."
          onPress={handleSend}
          loading={loading}
        />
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
    paddingBottom: 12,
  },
  backBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 20, fontWeight: "700" as const },
  content: { paddingHorizontal: 24, paddingTop: 16 },
  heroSection: { alignItems: "center", marginBottom: 36 },
  emojiCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  emoji: { fontSize: 48 },
  title: { fontSize: 24, fontWeight: "800" as const, marginBottom: 10, textAlign: "center" },
  subtitle: { fontSize: 14, textAlign: "center", lineHeight: 20 },
});
