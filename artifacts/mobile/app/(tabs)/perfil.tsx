import { Feather } from "@expo/vector-icons";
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
import Colors from "@/constants/colors";
import { useMaterials } from "@/context/MaterialsContext";

const menuItems = [
  { icon: "download" as const, label: "Meus downloads", badge: "3" },
  { icon: "star" as const, label: "Favoritos" },
  { icon: "book-open" as const, label: "Histórico de acessos" },
  { icon: "bell" as const, label: "Notificações" },
  { icon: "help-circle" as const, label: "Ajuda e suporte" },
  { icon: "info" as const, label: "Sobre o Edu BNCC" },
];

export default function PerfilScreen() {
  const insets = useSafeAreaInsets();
  const { materiais, savedMateriais } = useMaterials();
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: topInset + 12, paddingBottom: Platform.OS === "web" ? 120 : 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Perfil</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarEmoji}>👩‍🏫</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Professora Ana</Text>
          <Text style={styles.profileEmail}>ana.silva@escola.edu.br</Text>
          <View style={styles.planBadge}>
            <Feather name="zap" size={12} color={Colors.accent2} />
            <Text style={styles.planText}>Plano Gratuito</Text>
          </View>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{materiais.length}</Text>
          <Text style={styles.statLabel}>Materiais</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{savedMateriais.length}</Text>
          <Text style={styles.statLabel}>Salvos</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Downloads</Text>
        </View>
      </View>

      <View style={styles.premiumCard}>
        <View>
          <Text style={styles.premiumTitle}>🚀 Desbloqueie tudo!</Text>
          <Text style={styles.premiumText}>
            Acesso ilimitado a +500 materiais BNCC
          </Text>
        </View>
        <TouchableOpacity style={styles.premiumButton}>
          <Text style={styles.premiumButtonText}>Ver planos</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Configurações</Text>
      <View style={styles.menu}>
        {menuItems.map((item, idx) => (
          <TouchableOpacity
            key={item.label}
            style={[
              styles.menuItem,
              idx === menuItems.length - 1 && styles.menuItemLast,
            ]}
          >
            <View style={styles.menuIcon}>
              <Feather name={item.icon} size={18} color={Colors.primary} />
            </View>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <View style={styles.menuRight}>
              {item.badge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
              <Feather name="chevron-right" size={16} color={Colors.textLight} />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <Feather name="log-out" size={16} color={Colors.secondary} />
        <Text style={styles.logoutText}>Sair da conta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "800" as const,
    color: Colors.textPrimary,
    marginBottom: 20,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.cardBackground,
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    gap: 16,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  avatarEmoji: {
    fontSize: 36,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "800" as const,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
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
  planText: {
    fontSize: 11,
    fontWeight: "700" as const,
    color: "#B8960A",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "800" as const,
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: "600" as const,
  },
  premiumCard: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  premiumTitle: {
    fontSize: 16,
    fontWeight: "800" as const,
    color: Colors.white,
    marginBottom: 4,
  },
  premiumText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
  },
  premiumButton: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  premiumButtonText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: "700" as const,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700" as const,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  menu: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: 12,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(108,99,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: "500" as const,
  },
  menuRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  badge: {
    backgroundColor: Colors.secondary,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: "center",
  },
  badgeText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: "700" as const,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.secondary,
    backgroundColor: "rgba(255,107,107,0.06)",
  },
  logoutText: {
    color: Colors.secondary,
    fontSize: 15,
    fontWeight: "700" as const,
  },
});
