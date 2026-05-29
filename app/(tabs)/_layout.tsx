import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
export default function TabsLayout() {
  return (
    <>
      <Tabs
        screenOptions={{
          headerTintColor: "blue",
        }}
      >
        <Tabs.Screen
          name="history"
          options={{
            headerTitle: "PunctureWala",
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                name={focused ? "time" : "time-outline"}
                size={30}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="home"
          options={{
            headerTitle: "PunctureWala",
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                name={focused ? "home" : "home-outline"}
                size={30}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="help"
          options={{
            headerTitle: "PunctureWala",
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                name={focused ? "help-circle" : "help-circle-outline"}
                size={30}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            headerTitle: "PunctureWala",
            tabBarIcon: ({ focused, color }) => (
              <MaterialIcons
                name={focused ? "person" : "person-outline"}
                size={30}
                color={color}
              />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
