import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { useTheme } from "@/context/ThemeContext";

interface Props {
  title: string;
  loadingTitle?: string;
  onPress: () => void;
  loading?: boolean;
  variant?: "primary" | "outline";
  style?: object;
}

export default function AuthButton({
  title,
  loadingTitle,
  onPress,
  loading = false,
  variant = "primary",
  style,
}: Props) {
  const { colors } = useTheme();
  const isPrimary = variant === "primary";

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: isPrimary ? colors.primary : colors.cardBackground,
          borderColor: colors.primary,
          borderWidth: isPrimary ? 0 : 2,
          opacity: loading ? 0.7 : 1,
        },
        style,
      ]}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <>
          <ActivityIndicator color={isPrimary ? "#FFFFFF" : colors.primary} size="small" />
          <Text
            style={[
              styles.label,
              { color: isPrimary ? "#FFFFFF" : colors.primary, marginLeft: 8 },
            ]}
          >
            {loadingTitle ?? title}
          </Text>
        </>
      ) : (
        <Text style={[styles.label, { color: isPrimary ? "#FFFFFF" : colors.primary }]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "700" as const,
  },
});
