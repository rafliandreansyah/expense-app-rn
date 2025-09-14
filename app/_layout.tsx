import { GlobalStyles } from "@/constants/styles";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          headerTintColor: "white",
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="manage-expense/modal"
          options={{
            presentation: "modal",
            headerShown: true,
            title: "Manage Expense",
            headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
            headerTintColor: "white",
          }}
        />
      </Stack>
    </>
  );
}
