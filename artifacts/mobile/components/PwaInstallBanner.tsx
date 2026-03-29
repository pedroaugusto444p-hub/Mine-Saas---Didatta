import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "@/context/ThemeContext";

type InstallState = "idle" | "android" | "ios" | "hidden";

export function PwaInstallBanner() {
  const { colors } = useTheme();
  const [state, setState] = useState<InstallState>("idle");
  const deferredPrompt = useRef<any>(null);
  const slideAnim = useRef(new Animated.Value(120)).current;

  useEffect(() => {
    if (Platform.OS !== "web" || typeof window === "undefined") return;

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;

    if (isStandalone) return;

    const dismissed = sessionStorage.getItem("pwa-banner-dismissed");
    if (dismissed) return;

    const isIos =
      /iphone|ipad|ipod/i.test(navigator.userAgent) &&
      !(window as any).MSStream;

    if (isIos) {
      setTimeout(() => {
        setState("ios");
        show();
      }, 3000);
      return;
    }

    const handler = (e: any) => {
      e.preventDefault();
      deferredPrompt.current = e;
      setTimeout(() => {
        setState("android");
        show();
      }, 3000);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const show = () => {
    Animated.spring(slideAnim, {
      toValue: 0,
      useNativeDriver: true,
      friction: 8,
    }).start();
  };

  const hide = () => {
    sessionStorage.setItem("pwa-banner-dismissed", "1");
    Animated.timing(slideAnim, {
      toValue: 120,
      duration: 250,
      useNativeDriver: true,
    }).start(() => setState("hidden"));
  };

  const install = async () => {
    if (!deferredPrompt.current) return;
    deferredPrompt.current.prompt();
    const { outcome } = await deferredPrompt.current.userChoice;
    deferredPrompt.current = null;
    hide();
    if (outcome === "accepted") setState("hidden");
  };

  if (state === "idle" || state === "hidden") return null;

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: colors.cardBackground, transform: [{ translateY: slideAnim }] },
      ]}
      pointerEvents="box-none"
    >
      <View style={[styles.accent, { backgroundColor: colors.primary }]} />
      <View style={styles.content}>
        {state === "android" ? (
          <>
            <Text style={[styles.title, { color: colors.textPrimary }]}>
              📲 Instalar o Edu BNCC
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Adicione à tela inicial — sem App Store!
            </Text>
          </>
        ) : (
          <>
            <Text style={[styles.title, { color: colors.textPrimary }]}>
              📲 Instalar no iPhone/iPad
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Toque em{" "}
              <Text style={{ fontWeight: "700" }}>Compartilhar</Text>{" "}
              e depois{" "}
              <Text style={{ fontWeight: "700" }}>"Adicionar à Tela de Início"</Text>
            </Text>
          </>
        )}
      </View>

      <View style={styles.actions}>
        {state === "android" && (
          <TouchableOpacity
            style={[styles.installBtn, { backgroundColor: colors.primary }]}
            onPress={install}
            activeOpacity={0.85}
          >
            <Text style={styles.installBtnText}>Instalar</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.dismissBtn} onPress={hide} activeOpacity={0.7}>
          <Text style={[styles.dismissText, { color: colors.textSecondary }]}>✕</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 16,
    zIndex: 9999,
    gap: 12,
  },
  accent: {
    width: 4,
    height: 44,
    borderRadius: 2,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 17,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  installBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  installBtnText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  dismissBtn: {
    padding: 6,
  },
  dismissText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
