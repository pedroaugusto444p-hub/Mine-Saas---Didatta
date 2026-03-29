import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "@/context/ThemeContext";

interface Props extends TextInputProps {
  label: string;
  icon: keyof typeof Feather.glyphMap;
  error?: string;
  secureTextEntry?: boolean;
  showToggle?: boolean;
}

export default function AuthInput({
  label,
  icon,
  error,
  secureTextEntry,
  showToggle,
  ...rest
}: Props) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(secureTextEntry ?? false);

  const borderColor = error
    ? colors.secondary
    : focused
    ? colors.primary
    : colors.border;
  const borderWidth = focused || !!error ? 2 : 1.5;

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.label, { color: colors.textPrimary }]}>{label}</Text>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.cardBackground,
            borderColor,
            borderWidth,
          },
        ]}
      >
        <Feather
          name={icon}
          size={18}
          color={focused ? colors.primary : colors.textLight}
          style={styles.leftIcon}
        />
        <TextInput
          style={[styles.input, { color: colors.textPrimary }]}
          placeholderTextColor={colors.textLight}
          secureTextEntry={hidden}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoCorrect={false}
          {...rest}
        />
        {showToggle && (
          <TouchableOpacity
            onPress={() => setHidden((h) => !h)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Feather
              name={hidden ? "eye-off" : "eye"}
              size={18}
              color={colors.textLight}
            />
          </TouchableOpacity>
        )}
      </View>
      {!!error && (
        <Text style={[styles.error, { color: colors.secondary }]}>{error}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  label: {
    fontSize: 13,
    fontWeight: "600" as const,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
  },
  leftIcon: { marginRight: 10 },
  input: {
    flex: 1,
    fontSize: 15,
    height: "100%",
  },
  error: {
    fontSize: 12,
    marginTop: 5,
    fontWeight: "500" as const,
  },
});
