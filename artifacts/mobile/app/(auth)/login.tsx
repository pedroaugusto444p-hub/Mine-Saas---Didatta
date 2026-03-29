import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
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

function validate(email: string, senha: string) {
  const errors: { email?: string; senha?: string } = {};
  if (!email.trim()) errors.email = "Informe seu e-mail";
  else if (!email.includes("@") || !email.includes(".")) errors.email = "E-mail inválido";
  if (!senha) errors.senha = "Informe sua senha";
  else if (senha.length < 6) errors.senha = "Senha deve ter pelo menos 6 caracteres";
  return errors;
}

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [errors, setErrors] = useState<{ email?: string; senha?: string }>({});
  const [loading, setLoading] = useState(false);
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const handleLogin = async () => {
    const errs = validate(email, senha);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    const result = await login(email.trim(), senha);
    setLoading(false);
    if (!result.sucesso) {
      showToast("❌ " + (result.erro ?? "Erro ao entrar"));
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={[styles.header, { paddingTop: topInset + 8 }]}>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: colors.cardBackground }]}
          onPress={() => router.back()}
        >
          <Feather name="arrow-left" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Entrar</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: Platform.OS === "web" ? 80 : 40 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.greet, { color: colors.textPrimary }]}>Bem-vinda de volta! 👋</Text>
        <Text style={[styles.greetSub, { color: colors.textSecondary }]}>Entre com seu e-mail e senha</Text>

        <AuthInput
          label="E-mail"
          icon="mail"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="seu@email.com"
        />
        <AuthInput
          label="Senha"
          icon="lock"
          value={senha}
          onChangeText={setSenha}
          error={errors.senha}
          secureTextEntry
          showToggle
          placeholder="Sua senha"
        />

        <TouchableOpacity
          style={styles.forgotLink}
          onPress={() => router.push("/(auth)/forgot-password")}
        >
          <Text style={[styles.forgotText, { color: colors.primary }]}>Esqueci minha senha</Text>
        </TouchableOpacity>

        <AuthButton
          title="Entrar"
          loadingTitle="Entrando..."
          onPress={handleLogin}
          loading={loading}
        />

        <View style={styles.footerRow}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>Não tem conta? </Text>
          <TouchableOpacity onPress={() => router.replace("/(auth)/register")}>
            <Text style={[styles.footerLink, { color: colors.primary }]}>Criar conta grátis</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 20, fontWeight: "700" as const },
  content: { paddingHorizontal: 24, paddingTop: 8 },
  greet: { fontSize: 24, fontWeight: "800" as const, marginBottom: 6 },
  greetSub: { fontSize: 14, marginBottom: 28 },
  forgotLink: { alignSelf: "flex-end", marginTop: -6, marginBottom: 24 },
  forgotText: { fontSize: 13, fontWeight: "600" as const },
  footerRow: { flexDirection: "row", justifyContent: "center", marginTop: 24 },
  footerText: { fontSize: 14 },
  footerLink: { fontSize: 14, fontWeight: "700" as const },
});
