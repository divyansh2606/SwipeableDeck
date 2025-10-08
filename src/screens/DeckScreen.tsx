// src/screens/DeckScreen.tsx
import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useUsers, User } from "../hooks/useUsers";
import SwipeableCard from "../components/SwipeableCard";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

type RootStackParamList = {
  Deck: undefined;
  Summary: { results: { liked: User[]; disliked: User[] } };
};

const DeckScreen = () => {
  const { users, loading, error } = useUsers();
  const [deck, setDeck] = useState<User[]>([]);
  const [results, setResults] = useState<{ liked: User[]; disliked: User[] }>({
    liked: [],
    disliked: [],
  });

  const navigation =
    useNavigation<StackNavigationProp<RootStackParamList, "Deck">>();

  useEffect(() => {
    if (users.length) {
      setDeck(users);
    }

    const loadResults = async () => {
      try {
        const saved = await AsyncStorage.getItem("swipeResults");
        if (saved) {
          setResults(JSON.parse(saved));
        }
      } catch (e) {
        console.log("Failed to load saved results", e);
      }
    };
    loadResults();
  }, [users]);

  const handleSwipe = async (user: User, direction: "like" | "dislike") => {
    setDeck((prev) => prev.filter((u) => u.login.uuid !== user.login.uuid));

    const updatedResults = {
      liked: direction === "like" ? [...results.liked, user] : results.liked,
      disliked:
        direction === "dislike"
          ? [...results.disliked, user]
          : results.disliked,
    };
    setResults(updatedResults);

    try {
      await AsyncStorage.setItem(
        "swipeResults",
        JSON.stringify(updatedResults)
      );
    } catch (e) {
      console.log("Failed to save results:", e);
    }

    if (deck.length === 1) {
      navigation.navigate("Summary", { results: updatedResults });
    }
  };

  if (loading) return <Text style={styles.loading}>Loading users...</Text>;
  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <View style={styles.container}>
      {deck.slice(0, 3).map((user, index) => (
        <SwipeableCard
          key={user.login.uuid}
          user={user}
          onSwipeLeft={() => handleSwipe(user, "dislike")}
          onSwipeRight={() => handleSwipe(user, "like")}
          stackIndex={index} // this controls stacking
        />
      ))}

      {deck.length === 0 && (
        <Text style={styles.empty}>
          All cards swiped! Redirecting to summary...
        </Text>
      )}
    </View>
  );
};

export default DeckScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    fontSize: 18,
  },
  error: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    fontSize: 18,
    color: "red",
  },
  empty: { fontSize: 18, fontWeight: "bold", marginTop: 20 },
});
