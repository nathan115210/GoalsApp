import {
    Alert,
    Button,
    StyleSheet,
    TextInput,
    View,
    Modal,
    Image
} from "react-native";
import React from "react";
import {GoalItemProps} from "../App";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import Separator from "./Seprator";

export default function GoalInput({
                                      goals,
                                      setGoals,
                                      visible,
                                      onDismiss
                                  }: {
    visible: boolean;
    goals: GoalItemProps[];
    setGoals: React.Dispatch<React.SetStateAction<GoalItemProps[]>>;
    onDismiss: () => void;
}) {
    const [enteredGoalText, setEnteredGoalText] = React.useState<string>("");

    const handleGoalInputChange = (enteredValue: string) => {
        setEnteredGoalText(enteredValue);
    };

    const createDuplicatedAlert = () =>
        Alert.alert("Can not add", "This goal is existed already", [
            {
                text: "Ok",
                onPress: () => setEnteredGoalText("")
            }
        ]);

    const handleAddGoal = () => {
        if (!enteredGoalText) return;

        if (goals.some((goal) => goal.text === enteredGoalText)) {
            createDuplicatedAlert();
            return;
        }

        setGoals((prevGoals) => [
            {text: enteredGoalText, id: Math.random().toString()},
            ...prevGoals
        ]);
        //clear input fielded
        setEnteredGoalText("");
        onDismiss();
    };
    const cancelHandler = () => {
        if (!!enteredGoalText) setEnteredGoalText("");
        onDismiss();
    };

    return (
        <Modal visible={visible} animationType="slide" onDismiss={onDismiss}>
            <SafeAreaProvider>
                <SafeAreaView style={styles.container}>
                    {/*TODO: use scrollView for more fields*/}
                    <View style={styles.inputsContainer}>
                        <Image source={require("../assets/goal.png")} style={styles.image}/>
                        <TextInput
                            style={styles.textInput}
                            placeholder={"Your goal!"}
                            value={enteredGoalText}
                            onChangeText={handleGoalInputChange}
                        />
                    </View>
                    <View style={styles.inputAction}>
                        <Button
                            disabled={!enteredGoalText}
                            title={"Add"}
                            onPress={handleAddGoal}
                            accessibilityLabel="Add more"
                        />
                        <Button
                            title={"Cancel"}
                            color={"red"}
                            accessibilityLabel="Cancel"
                            onPress={cancelHandler}
                        />
                    </View>
                </SafeAreaView>
            </SafeAreaProvider>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8
    },
    inputsContainer: {
        width: "100%",
        gap: 8,
        paddingHorizontal: 14,
        alignItems: "center"
    },
    image: {
        width: 200,
        height: 200,
        alignItems: "center"
    },
    textInput: {
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "#000",
        borderRadius: 6,
        width: "100%",
        padding: 10
    },
    inputAction: {
        paddingTop: 6,
        paddingHorizontal: 10,
        borderTopWidth: 2,
        borderTopColor: "#ccc",
        width: "90%",
        flexDirection: "row",
        justifyContent: "space-between"
    }
});
