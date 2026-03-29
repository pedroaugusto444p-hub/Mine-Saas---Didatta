import React from "react";
import {
  FlatList,
  StyleSheet,
  View,
} from "react-native";
import MaterialCard from "@/components/MaterialCard";
import SectionHeader from "@/components/SectionHeader";
import { Material } from "@/data/materiais";

interface Props {
  title: string;
  items: Material[];
  onSeeAll?: () => void;
}

export default function HorizontalCarousel({ title, items, onSeeAll }: Props) {
  return (
    <View style={styles.section}>
      <SectionHeader title={title} onSeeAll={onSeeAll} />
      <FlatList
        data={items}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <MaterialCard material={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  list: {
    paddingHorizontal: 20,
  },
});
