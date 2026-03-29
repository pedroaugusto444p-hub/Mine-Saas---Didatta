import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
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

type Errors = Partial<Record<"nome" | "email" | "senha" | "confirmar" | "termos", string>>;

function validate(nome: string, email: string, senha: string, confirmar: string, termos: boolean): Errors {
  const e: Errors = {};
  if (!nome.trim()) e.nome = "Informe seu nome";
  else if (nome.trim().length < 3) e.nome = "Nome muito curto";
  if (!email.trim()) e.email = "Informe seu e-mail";
  else if (!email.includes("@") || !email.includes(".")) e.email = "E-mail inválido";
  if (!senha) e.senha = "Informe uma senha";
  else if (senha.length < 6) e.senha = "Senha deve ter pelo menos 6 caracteres";
  if (!confirmar) e.confirmar = "Confirme sua senha";
  else if (confirmar !== senha) e.confirmar = "As senhas não coincidem";
  if (!termos) e.termos = "Aceite os termos para continuar";
  return e;
}

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { cadastrar } = useAuth();
  const { showToast } = useToast();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [termos, setTermos] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const handleRegister = async () => {
    const errs = validate(nome, email, senha, confirmar, termos);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    const result = await cadastrar(nome.trim(), email.trim(), senha);
    setLoading(false);
    if (result.sucesso) {
      showToast("🎉 Conta criada com sucesso!");
    } else {
      showToast("❌ " + (result.erro ?? "Erro ao criar conta"));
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
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Criar conta</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: Platform.OS === "web" ? 80 : 40 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.greet, { color: colors.textPrimary }]}>Vamos começar! 🎉</Text>
        <Text style={[styles.greetSub, { color: colors.textSecondary }]}>
          Crie sua conta em menos de 1 minuto
        </Text>

        <AuthInput
          label="Seu nome"
          icon="user"
          value={nome}
          onChangeText={setNome}
          error={errors.nome}
          placeholder="Ex: Ana Souza"
          autoCapitalize="words"
        />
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
        <View>
          <AuthInput
            label="Senha"
            icon="lock"
            value={senha}
            onChangeText={setSenha}
            error={errors.senha}
            secureTextEntry
            showToggle
            placeholder="Crie uma senha segura"
          />
          <View style={{ marginTop: -10, marginBottom: 16 }}>
            <PasswordStrengthBar password={senha} />
          </View>
        </View>
        <AuthInput
          label="Confirmar senha"
          icon="lock"
          value={confirmar}
          onChangeText={setConfirmar}
          error={errors.confirmar}
          secureTextEntry
          showToggle
          placeholder="Repita sua senha"
        />

        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setTermos((t) => !t)}
          activeOpacity={0.8}
        >
          <View
            style={[
              styles.checkbox,
              {
                backgroundColor: termos ? colors.primary : colors.cardBackground,
                borderColor: termos ? colors.primary : colors.border,
              },
            ]}
          >
            {termos && <Feather name="check" size={14} color="#FFFFFF" />}
          </View>
          <Text style={[styles.checkboxText, { color: colors.textSecondary }]}>
            Li e aceito os{" "}
            <Text
              style={{ color: colors.primary, textDecorationLine: "underline" }}
              onPress={() => setShowTerms(true)}
            >
              Termos de Uso e Política de Privacidade
            </Text>
          </Text>
        </TouchableOpacity>
        {!!errors.termos && (
          <Text style={[styles.termError, { color: colors.secondary }]}>{errors.termos}</Text>
        )}

        <AuthButton
          title="Criar minha conta"
          loadingTitle="Criando conta..."
          onPress={handleRegister}
          loading={loading}
          style={{ marginTop: 20 }}
        />

        <View style={styles.footerRow}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>Já tem conta? </Text>
          <TouchableOpacity onPress={() => router.replace("/(auth)/login")}>
            <Text style={[styles.footerLink, { color: colors.primary }]}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={showTerms} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Termos de Uso</Text>
            <ScrollView style={{ maxHeight: 300 }}>
              <Text style={[styles.modalText, { color: colors.textSecondary }]}>
                Bem-vinda ao Edu BNCC! Ao usar nosso aplicativo, você concorda com os seguintes termos:
                {"\n\n"}1. Os materiais são para uso educacional exclusivo.
                {"\n\n"}2. Não é permitida a reprodução comercial sem autorização.
                {"\n\n"}3. Seus dados são armazenados localmente e nunca compartilhados com terceiros.
                {"\n\n"}4. O app pode ser atualizado a qualquer momento para melhorar sua experiência.
                {"\n\n"}5. Em caso de dúvidas, entre em contato pelo suporte.
              </Text>
            </ScrollView>
            <TouchableOpacity
              style={[styles.modalBtn, { backgroundColor: colors.primary }]}
              onPress={() => { setTermos(true); setShowTerms(false); }}
            >
              <Text style={styles.modalBtnText}>Aceitar e fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  greet: { fontSize: 24, fontWeight: "800" as const, marginBottom: 6 },
  greetSub: { fontSize: 14, marginBottom: 24 },
  checkboxRow: { flexDirection: "row", alignItems: "flex-start", gap: 12, marginTop: 4 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: 2,
  },
  checkboxText: { flex: 1, fontSize: 13, lineHeight: 20 },
  termError: { fontSize: 12, marginTop: 6, fontWeight: "500" as const },
  footerRow: { flexDirection: "row", justifyContent: "center", marginTop: 24 },
  footerText: { fontSize: 14 },
  footerLink: { fontSize: 14, fontWeight: "700" as const },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  modalBox: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: "800" as const, marginBottom: 16 },
  modalText: { fontSize: 14, lineHeight: 22 },
  modalBtn: { marginTop: 20, borderRadius: 14, height: 52, alignItems: "center", justifyContent: "center" },
  modalBtnText: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" as const },
});
