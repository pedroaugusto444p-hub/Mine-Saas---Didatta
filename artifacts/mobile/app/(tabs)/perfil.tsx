import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useDownloads } from "@/context/DownloadsContext";
import { useMaterials } from "@/context/MaterialsContext";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/context/ToastContext";

export default function PerfilScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { materiais, savedMateriais } = useMaterials();
  const { totalDownloads } = useDownloads();
  const { colors, isDark, toggleTheme } = useTheme();
  const { usuario, logout } = useAuth();
  const { showToast } = useToast();
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const menuItems = [
    { icon: "download" as const, label: "Meus downloads", onPress: () => router.push("/downloads" as any) },
    { icon: "heart" as const, label: "Favoritos", onPress: () => router.push("/(tabs)/salvos" as any) },
    { icon: "info" as const, label: "Sobre a BNCC", onPress: () => router.push("/sobre-bncc" as any) },
    { icon: "bell" as const, label: "Notificações", onPress: () => showToast("Em breve! 🔔") },
    { icon: "help-circle" as const, label: "Ajuda e suporte", onPress: () => showToast("Em breve! 🛠️") },
  ];

  const handleLogout = async () => {
    await logout();
    showToast("👋 Até logo!");
  };

  const displayName = usuario?.nome ?? "Professora";
  const displayEmail = usuario?.email ?? "conta@escola.edu.br";
  const firstLetter = displayName.charAt(0).toUpperCase();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: topInset + 12, paddingBottom: Platform.OS === "web" ? 120 : 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: colors.textPrimary }]}>Perfil</Text>

      <View style={[styles.profileCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
        <View style={[styles.avatar, { backgroundColor: `${colors.primary}22`, borderColor: colors.primary }]}>
          <Text style={[styles.avatarInitial, { color: colors.primary }]}>{firstLetter}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={[styles.profileName, { color: colors.textPrimary }]}>{displayName}</Text>
          <Text style={[styles.profileEmail, { color: colors.textSecondary }]}>{displayEmail}</Text>
          <View style={styles.planBadge}>
            <Feather name="zap" size={12} color={colors.accent2} />
            <Text style={styles.planText}>
              {usuario?.plano === "premium" ? "Plano Premium" : "Plano Gratuito"}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.statsRow}>
        {[
          { num: materiais.length, lbl: "Materiais" },
          { num: savedMateriais.length, lbl: "Salvos" },
          { num: totalDownloads, lbl: "Downloads" },
        ].map(({ num, lbl }) => (
          <View key={lbl} style={[styles.statCard, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.statNumber, { color: colors.primary }]}>{num}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{lbl}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.premiumCard, { backgroundColor: colors.primary }]}>
        <View>
          <Text style={styles.premiumTitle}>🚀 Desbloqueie tudo!</Text>
          <Text style={styles.premiumText}>Acesso ilimitado a +500 materiais BNCC</Text>
        </View>
        <TouchableOpacity style={styles.premiumButton}>
          <Text style={[styles.premiumButtonText, { color: colors.primary }]}>Ver planos</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Configurações</Text>
      <View style={[styles.menu, { backgroundColor: colors.cardBackground }]}>
        <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
          <View style={[styles.menuIcon, { backgroundColor: `${colors.primary}18` }]}>
            <Feather name={isDark ? "sun" : "moon"} size={18} color={colors.primary} />
          </View>
          <Text style={[styles.menuLabel, { color: colors.textPrimary }]}>
            {isDark ? "Modo Claro" : "Modo Escuro"}
          </Text>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: `${colors.primary}80` }}
            thumbColor={isDark ? colors.primary : colors.textLight}
          />
        </View>

        {menuItems.map((item, idx) => (
          <TouchableOpacity
            key={item.label}
            onPress={item.onPress}
            activeOpacity={0.7}
            style={[
              styles.menuItem,
              { borderBottomColor: colors.border },
              idx === menuItems.length - 1 && styles.menuItemLast,
            ]}
          >
            <View style={[styles.menuIcon, { backgroundColor: `${colors.primary}18` }]}>
              <Feather name={item.icon} size={18} color={colors.primary} />
            </View>
            <Text style={[styles.menuLabel, { color: colors.textPrimary }]}>{item.label}</Text>
            <Feather name="chevron-right" size={16} color={colors.textLight} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.logoutButton, { borderColor: colors.secondary }]}
        onPress={handleLogout}
      >
        <Feather name="log-out" size={16} color={colors.secondary} />
        <Text style={[styles.logoutText, { color: colors.secondary }]}>Sair da conta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20 },
  title: { fontSize: 24, fontWeight: "800" as const, marginBottom: 20 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    gap: 16,
    borderWidth: 1,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
  },
  avatarInitial: { fontSize: 32, fontWeight: "800" as const },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 18, fontWeight: "800" as const, marginBottom: 2 },
  profileEmail: { fontSize: 13, marginBottom: 8 },
  planBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,230,109,0.2)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  planText: { fontSize: 11, fontWeight: "700" as const, color: "#B8960A" },
  statsRow: { flexDirection: "row", gap: 12, marginBottom: 20 },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statNumber: { fontSize: 24, fontWeight: "800" as const, marginBottom: 4 },
  statLabel: { fontSize: 12, fontWeight: "600" as const },
  premiumCard: {
    borderRadius: 20,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  premiumTitle: { fontSize: 16, fontWeight: "800" as const, color: "#FFFFFF", marginBottom: 4 },
  premiumText: { fontSize: 12, color: "rgba(255,255,255,0.8)" },
  premiumButton: { backgroundColor: "#FFFFFF", borderRadius: 12, paddingHorizontal: 16, paddingVertical: 10 },
  premiumButtonText: { fontSize: 13, fontWeight: "700" as const },
  sectionTitle: { fontSize: 16, fontWeight: "700" as const, marginBottom: 12 },
  menu: {
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 12,
  },
  menuItemLast: { borderBottomWidth: 0 },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: "500" as const },
  menuRight: { flexDirection: "row", alignItems: "center", gap: 8 },
  badge: {
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: "center",
  },
  badgeText: { color: "#FFFFFF", fontSize: 11, fontWeight: "700" as const },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    backgroundColor: "rgba(255,107,107,0.06)",
  },
  logoutText: { fontSize: 15, fontWeight: "700" as const },
});
