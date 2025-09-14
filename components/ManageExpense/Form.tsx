import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Input from "./Input";

export default function Form() {
  const [inputValue, setInputValue] = useState({
    amount: "",
    date: "",
    description: "",
  });
  function inputChangeHandler(inputIdentifier: string, value: string) {
    setInputValue((prevState) => ({ ...prevState, [inputIdentifier]: value }));
  }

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
});
