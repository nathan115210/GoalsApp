import { StyleSheet, View, Text, FlatList, Button, StatusBar } from "react-native";
import React from "react";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import GoalInput from "./components/GoalInput";
import GoalItem from "./components/GoalItem";
import Separator from "./components/Seprator";

export interface GoalItemProps {
  id: string;
  text: string;
}

export default function App() {
  const [modalIsVisible, setModalIsVisible] = React.useState<boolean>(false);
  const [goals, setGoals] = React.useState<GoalItemProps[]>([]);
  const handleDeleteGoal = (id: string) =>
    setGoals((prevGoals) => prevGoals.filter((g) => g.id !== id));

  const handleModalDismiss = () => setModalIsVisible(false);

  return (
    <>
      <StatusBar barStyle={"dark-content"} />
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <Button
            title={"Add New Goal"}
            color={"#0accb5"}
            onPress={() => setModalIsVisible(true)}
          />
          <GoalInput
            visible={modalIsVisible}
            goals={goals}
            setGoals={setGoals}
            onDismiss={handleModalDismiss}
          />
          <Separator />

          <View style={styles.goalsContainer}>
            {goals.length === 0 && <Text>No goals</Text>}

            <FlatList
              alwaysBounceVertical={false}
              data={goals}
              keyExtractor={(goalItem, index) => `${goalItem}-${index}`}
              renderItem={(goalItem) => {
                return (
                  <GoalItem onDelete={handleDeleteGoal} goalItem={goalItem} />
                );
              }}
            />
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 14,
    marginTop: 20
  },

  goalsContainer: {
    flex: 5
  },
});
