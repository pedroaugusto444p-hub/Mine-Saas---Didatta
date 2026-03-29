import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewToken,
} from "react-native";
import Colors from "@/constants/colors";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const BANNER_WIDTH = SCREEN_WIDTH - 40;

const banners = [
  {
    id: "1",
    bg: "#6C63FF",
    emoji: "🌟",
    titulo: "Planejamento Semanal Completo",
    subtitulo: "5 aulas prontas, é só imprimir",
  },
  {
    id: "2",
    bg: "#FF6B6B",
    emoji: "🐣",
    titulo: "Páscoa Planejada",
    subtitulo: "Sequência didática especial",
  },
  {
    id: "3",
    bg: "#4ECDC4",
    emoji: "✏️",
    titulo: "Leitura Destravada",
    subtitulo: "Trilha de alfabetização BNCC",
  },
];

export default function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatRef = useRef<FlatList>(null);

  const onViewRef = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setActiveIndex(viewableItems[0].index);
      }
    }
  );

  return (
    <View style={styles.wrapper}>
      <FlatList
        ref={flatRef}
        data={banners}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={BANNER_WIDTH + 16}
        decelerationRate="fast"
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 0 }}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.banner,
              { backgroundColor: item.bg, width: BANNER_WIDTH },
            ]}
          >
            <Text style={styles.bannerEmoji}>{item.emoji}</Text>
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>{item.titulo}</Text>
              <Text style={styles.bannerSubtitle}>{item.subtitulo}</Text>
              <TouchableOpacity style={styles.bannerButton}>
                <Text style={styles.bannerButtonText}>Ver agora</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <View style={styles.dots}>
        {banners.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === activeIndex && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 20,
    marginBottom: 8,
  },
  banner: {
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    height: 140,
    marginRight: 16,
    overflow: "hidden",
  },
  bannerEmoji: {
    fontSize: 56,
    marginRight: 16,
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: "800" as const,
    color: Colors.white,
    marginBottom: 4,
    lineHeight: 20,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
    marginBottom: 10,
  },
  bannerButton: {
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignSelf: "flex-start",
  },
  bannerButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: "700" as const,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.border,
  },
  dotActive: {
    width: 18,
    backgroundColor: Colors.primary,
  },
});
