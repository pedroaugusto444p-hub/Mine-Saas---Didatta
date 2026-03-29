import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "@/constants/colors";
import { useMaterials } from "@/context/MaterialsContext";
import { Material } from "@/data/materiais";

interface Props {
  material: Material;
  width?: number;
}

export default function MaterialCard({ material, width = 160 }: Props) {
  const router = useRouter();
  const { toggleSave, isSaved } = useMaterials();
  const saved = isSaved(material.id);
  const height = (width / 160) * 220;
  const coverHeight = height * 0.7;
  const infoHeight = height * 0.3;

  const categoryColor =
    Colors.categoryColors[material.categoria] ?? { start: material.corFundo, end: material.corFundo };

  return (
    <Pressable
      style={[styles.card, { width, height }]}
      onPress={() => router.push(`/material/${material.id}` as any)}
    >
      <View
        style={[
          styles.cover,
          {
            height: coverHeight,
            backgroundColor: categoryColor.start,
          },
        ]}
      >
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{material.campoBncc}</Text>
        </View>
        <Text style={styles.emoji}>{material.emoji}</Text>
      </View>
      <View style={[styles.info, { height: infoHeight }]}>
        <Text style={styles.titulo} numberOfLines={2}>
          {material.titulo}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.codigo}>{material.codigoBncc}</Text>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation?.();
              toggleSave(material.id);
            }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Feather
              name={saved ? "heart" : "heart"}
              size={16}
              color={saved ? Colors.secondary : Colors.textLight}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
    marginRight: 12,
  },
  cover: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: "700" as const,
  },
  emoji: {
    fontSize: 48,
  },
  info: {
    padding: 8,
    justifyContent: "space-between",
  },
  titulo: {
    fontSize: 12,
    fontWeight: "600" as const,
    color: Colors.textPrimary,
    lineHeight: 16,
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  codigo: {
    fontSize: 10,
    color: Colors.primary,
    fontWeight: "700" as const,
  },
});
