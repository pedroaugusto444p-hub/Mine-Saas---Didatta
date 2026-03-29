import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

const { width } = Dimensions.get("window");

const slides = [
  {
    key: "1",
    emoji: "📚",
    title: "Materiais prontos\npara sua aula",
    subtitle:
      "Mais de 100 atividades alinhadas à BNCC, organizadas por campo de experiência.",
  },
  {
    key: "2",
    emoji: "🎯",
    title: "Encontre em segundos",
    subtitle:
      "Busque por tema, código BNCC ou campo de experiência. Simples assim.",
  },
  {
    key: "3",
    emoji: "⬇️",
    title: "Baixe e aplique hoje",
    subtitle:
      "PDFs prontos para imprimir. Código BNCC em destaque para o seu diário de classe.",
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { concluirOnboarding } = useAuth();
  const { colors } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatRef = useRef<FlatList>(null);

  const goNext = async () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1;
      flatRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    } else {
      await concluirOnboarding();
      router.replace("/(auth)/welcome");
    }
  };

  const skip = async () => {
    await concluirOnboarding();
    router.replace("/(auth)/welcome");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {currentIndex < slides.length - 1 && (
        <TouchableOpacity style={styles.skipBtn} onPress={skip}>
          <Text style={[styles.skipText, { color: colors.textLight }]}>Pular</Text>
        </TouchableOpacity>
      )}

      <FlatList
        ref={flatRef}
        data={slides}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
        onMomentumScrollEnd={(e) => {
          setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width));
        }}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.emojiCircle, { backgroundColor: `${colors.primary}18` }]}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <Text style={[styles.title, { color: colors.textPrimary }]}>{item.title}</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {item.subtitle}
            </Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor: i === currentIndex ? colors.primary : colors.border,
                  width: i === currentIndex ? 20 : 8,
                },
              ]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.nextBtn,
            currentIndex === slides.length - 1
              ? { backgroundColor: colors.primary }
              : { backgroundColor: `${colors.primary}18` },
          ]}
          onPress={goNext}
        >
          <Text
            style={[
              styles.nextBtnText,
              {
                color:
                  currentIndex === slides.length - 1 ? "#FFFFFF" : colors.primary,
              },
            ]}
          >
            {currentIndex === slides.length - 1 ? "Começar" : "Próximo →"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: Platform.OS === "web" ? 34 : 40 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  skipBtn: {
    position: "absolute",
    top: Platform.OS === "web" ? 80 : 56,
    right: 24,
    zIndex: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  skipText: { fontSize: 14, fontWeight: "600" as const },
  slide: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingTop: 40,
  },
  emojiCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 36,
  },
  emoji: { fontSize: 64 },
  title: {
    fontSize: 26,
    fontWeight: "800" as const,
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 32,
    marginBottom: 20,
  },
  dots: { flexDirection: "row", gap: 6, alignItems: "center" },
  dot: { height: 8, borderRadius: 4 },
  nextBtn: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
  },
  nextBtnText: { fontSize: 15, fontWeight: "700" as const },
});
