import { ExpenseInput } from "@/store/expense-context";
import { useLayoutEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import Button from "../UI/Button";
import Input from "./Input";

type FormProps = {
  isEditing: boolean;
  cancelHandler: () => void;
  onSubmitHandler: (expenseData: ExpenseInput) => void;
  defaultValue?: ExpenseInput;
};

export default function Form({
  isEditing,
  cancelHandler,
  onSubmitHandler,
  defaultValue,
}: FormProps) {
  const [inputValue, setInputValue] = useState({
    amount: "",
    date: "",
    description: "",
  });
  function inputChangeHandler(inputIdentifier: string, value: string) {
    setInputValue((prevState) => ({ ...prevState, [inputIdentifier]: value }));
  }

  function submitHandler() {
    const expenseData: ExpenseInput = {
      amount: +inputValue.amount,
      date: new Date(inputValue.date),
      description: inputValue.description,
    };

    const amountIsValid = !isNaN(expenseData.amount) && expenseData.amount > 0;
    const dateIsValid = expenseData.date.toString() !== "Invalid Date";
    const descriptionIsValid = expenseData.description.trim().length > 0;

    if (!amountIsValid || !dateIsValid || !descriptionIsValid) {
      Alert.alert("Invalid input", "Please check your input value!");
      return;
    }

    onSubmitHandler(expenseData);
  }

  useLayoutEffect(() => {
    if (isEditing) {
      setInputValue({
        amount: defaultValue?.amount.toString() ?? "",
        description: defaultValue?.description ?? "",
        date: defaultValue?.date.toLocaleDateString("en-CA") ?? "",
      });
    }
  }, [isEditing, defaultValue]);

  return (
    <View style={styles.container}>
      <View style={styles.containerAmountDate}>
        <Input
          label="amount"
          textInputConfig={{
            keyboardType: "decimal-pad",
            onChangeText: inputChangeHandler.bind(undefined, "amount"),
            value: inputValue.amount,
          }}
          style={styles.rowInput}
        />
        <Input
          label="date"
          textInputConfig={{
            placeholder: "YYYY-MM-DD",
            maxLength: 10,
            onChangeText: inputChangeHandler.bind(undefined, "date"),
            value: inputValue.date,
          }}
          style={styles.rowInput}
        />
      </View>
      <Input
        label="description"
        textInputConfig={{
          multiline: true,
          // autoCorrect: false,
          // autoCapitalize: "none",
          onChangeText: inputChangeHandler.bind(undefined, "description"),
          value: inputValue.description,
        }}
      />
      <View style={styles.buttons}>
        <Button style={styles.button} mode="flat" onPress={cancelHandler}>
          Cancel
        </Button>
        <Button style={styles.button} onPress={submitHandler}>
          {isEditing ? "Update" : "Add"}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 16 },
  containerAmountDate: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rowInput: {
    flex: 1,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    minWidth: 120,
    marginHorizontal: 8,
  },
});
