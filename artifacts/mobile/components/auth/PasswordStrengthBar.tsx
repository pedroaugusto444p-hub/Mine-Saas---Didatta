import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";

interface Props {
  password: string;
}

function getStrength(password: string) {
  if (!password) return null;
  if (password.length < 6) {
    return { text: "Senha fraca", color: "#FF6B6B", flex: 0.33 };
  }
  const hasLetters = /[a-zA-Z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  if (password.length >= 8 && hasLetters && hasNumbers) {
    return { text: "Senha forte", color: "#00B894", flex: 1 };
  }
  return { text: "Senha média", color: "#FFE66D", flex: 0.66 };
}

export default function PasswordStrengthBar({ password }: Props) {
  const { colors } = useTheme();
  const strength = getStrength(password);
  if (!strength) return null;

  return (
    <View style={styles.wrapper}>
      <View style={[styles.track, { backgroundColor: colors.border }]}>
        <View
          style={[
            styles.fill,
            { flex: strength.flex, backgroundColor: strength.color },
          ]}
        />
        <View style={{ flex: 1 - strength.flex }} />
      </View>
      <Text style={[styles.label, { color: strength.color }]}>{strength.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  track: {
    flex: 1,
    height: 5,
    borderRadius: 3,
    flexDirection: "row",
    overflow: "hidden",
  },
  fill: { borderRadius: 3 },
  label: {
    fontSize: 11,
    fontWeight: "700" as const,
    minWidth: 80,
  },
});
