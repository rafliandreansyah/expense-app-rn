import React from "react";
import { FlatList, ListRenderItem } from "react-native";
import { Expense } from "../../store/expense-context"; // import tipe Expense jika ada
import ExpenseItem from "./ExpenseItem";

// Tipe props
interface ExpensesListProps {
  expenses: Expense[];
}

// Render item function dengan tipe FlatList
const renderExpenseItem: ListRenderItem<Expense> = ({ item }) => {
  return <ExpenseItem {...item} />;
};

const ExpensesList: React.FC<ExpensesListProps> = ({ expenses }) => {
  return (
    <FlatList
      data={expenses}
      renderItem={renderExpenseItem}
      keyExtractor={(item) => item.id}
    />
  );
};

export default ExpensesList;
