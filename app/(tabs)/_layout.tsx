import { GlobalStyles } from "@/constants/styles";
import { Ionicons } from "@expo/vector-icons";
import { router, Tabs } from "expo-router";
import { Pressable } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        headerTintColor: "white",
        tabBarStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        tabBarActiveTintColor: GlobalStyles.colors.accent500,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Recent Expenses",
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="hourglass" size={size} color={color} />;
          },
          headerRight: () => {
            return (
              <Pressable
                onPress={() => {
                  router.push("/manage-expense/modal");
                }}
              >
                <Ionicons
                  name="add"
                  size={24}
                  color="white"
                  style={{ marginRight: 16 }}
                />
              </Pressable>
            );
          },
        }}
      />
      <Tabs.Screen
        name="all-expense"
        options={{
          title: "All Expenses",
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="calendar" size={size} color={color} />;
          },
        }}
      />
    </Tabs>
  );
}
