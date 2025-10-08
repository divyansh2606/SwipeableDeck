import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import DeckScreen from "./src/screens/DeckScreen";
import SummaryScreen from "./src/screens/SummaryScreen";

export type RootStackParamList = {
  Deck: undefined;
  Summary: { results: { liked: any[]; disliked: any[] } };
};

const Stack = createStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Deck"
        screenOptions={{
          headerStyle: { backgroundColor: "#007bff" },
          headerTintColor: "#fff",
          headerTitleAlign: "center",
        }}
      >
        <Stack.Screen
          name="Deck"
          component={DeckScreen}
          options={{ title: "Swipe Deck" }}
        />
        <Stack.Screen
          name="Summary"
          component={SummaryScreen}
          options={{ title: "Your Summary" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
