import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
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
import PasswordStrengthBar from "@/components/auth/PasswordStrengthBar";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/context/ToastContext";

export default function ResetPasswordScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { redefinirSenha } = useAuth();
  const { showToast } = useToast();
  const { email } = useLocalSearchParams<{ email: string }>();
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [errors, setErrors] = useState<{ senha?: string; confirmar?: string }>({});
  const [loading, setLoading] = useState(false);
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const handleSave = async () => {
    const errs: typeof errors = {};
    if (!senha) errs.senha = "Informe a nova senha";
    else if (senha.length < 6) errs.senha = "Senha muito curta";
    if (!confirmar) errs.confirmar = "Confirme a nova senha";
    else if (confirmar !== senha) errs.confirmar = "As senhas não coincidem";
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    const result = await redefinirSenha(email ?? "", senha);
    setLoading(false);
    if (result.sucesso) {
      showToast("✅ Senha criada com sucesso! Bem-vindo(a)!");
      router.replace("/(tabs)/");
    } else {
      showToast("❌ " + (result.erro ?? "Erro ao atualizar senha"));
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
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Nova senha</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 40 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroSection}>
          <View style={[styles.emojiCircle, { backgroundColor: `${colors.primary}18` }]}>
            <Text style={styles.emoji}>🔑</Text>
          </View>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Crie uma nova senha</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Sua nova senha deve ter pelo menos 6 caracteres
          </Text>
        </View>

        <View>
          <AuthInput
            label="Nova senha"
            icon="lock"
            value={senha}
            onChangeText={setSenha}
            error={errors.senha}
            secureTextEntry
            showToggle
            placeholder="Nova senha"
          />
          <View style={{ marginTop: -10, marginBottom: 16 }}>
            <PasswordStrengthBar password={senha} />
          </View>
        </View>

        <AuthInput
          label="Confirmar nova senha"
          icon="lock"
          value={confirmar}
          onChangeText={setConfirmar}
          error={errors.confirmar}
          secureTextEntry
          showToggle
          placeholder="Repita a nova senha"
        />

        <AuthButton
          title="Salvar nova senha"
          loadingTitle="Salvando..."
          onPress={handleSave}
          loading={loading}
          style={{ marginTop: 8 }}
        />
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
  backBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 20, fontWeight: "700" as const },
  content: { paddingHorizontal: 24, paddingTop: 8 },
  heroSection: { alignItems: "center", marginBottom: 32 },
  emojiCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  emoji: { fontSize: 48 },
  title: { fontSize: 24, fontWeight: "800" as const, marginBottom: 8, textAlign: "center" },
  subtitle: { fontSize: 14, textAlign: "center", lineHeight: 20 },
});
