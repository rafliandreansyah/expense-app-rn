import ExpensesOutput from "@/components/ExpensesOutput/ExpensesOutput";
import { ExpenseContext } from "@/store/expense-context";
import { useContext } from "react";
export default function AllExpenseScreen() {
  const expensesCtx = useContext(ExpenseContext);

  return (
    <ExpensesOutput
      expenses={expensesCtx.expenses}
      expensesPeriod="Total"
      fallbackText="No registered expenses found!"
    />
  );
}
