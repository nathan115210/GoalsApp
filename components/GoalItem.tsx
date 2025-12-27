// components/GoalItem.tsx
import React from "react";
import {
  StyleSheet,
  Text,
  View,
  type ListRenderItemInfo,
  Pressable,
  Button,
} from "react-native";
import type { GoalItemProps } from "../App";

export default function GoalItem({
  goalItem,
  onDelete,
}: {
  goalItem: ListRenderItemInfo<GoalItemProps>;
  onDelete: (id: string) => void;
}) {
  return (
    <View style={styles.goalListItem}>
      <Pressable
        android_ripple={{ color: "rgba(255,255,0,0.3)", foreground: true }}
        style={({ pressed }) => pressed && styles.pressable}
        onPress={() => console.log(goalItem.item.id)}
      >
        <Text>{goalItem.item.text}</Text>
      </Pressable>

      <Button
        title={"Delete"}
        color="red"
        onPress={() => onDelete(goalItem.item.id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  goalListItem: {
    margin: 4,
    borderRadius: 6,
    backgroundColor: "#0accb5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    overflow: "hidden",
    padding: 8,
  },
  pressable: {
    flex: 1,
    borderRadius: 6,
    borderStyle: "solid",
    borderWidth: 1,
    padding: 8,
    width: "100%",
    backgroundColor: "rgba(255,255,0,0.3)",
  },
  delete: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  deleteText: {
    color: "red",
    fontWeight: "600",
  },
});
