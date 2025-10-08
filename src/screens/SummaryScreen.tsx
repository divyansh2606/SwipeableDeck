import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { User } from "../hooks/useUsers";

type RootStackParamList = {
  Deck: undefined;
  Summary: { results: { liked: User[]; disliked: User[] } };
};

type SummaryRouteProp = RouteProp<RootStackParamList, "Summary">;
type NavigationProp = StackNavigationProp<RootStackParamList, "Summary">;

const SummaryScreen = () => {
  const route = useRoute<SummaryRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const [results, setResults] = useState<{ liked: User[]; disliked: User[] }>({
    liked: [],
    disliked: [],
  });

  useEffect(() => {
    // Use navigation params if available
    if (route.params?.results) {
      setResults(route.params.results);
    } else {
      // Fallback: load from AsyncStorage if user reopens app
      const loadResults = async () => {
        try {
          const saved = await AsyncStorage.getItem("swipeResults");
          if (saved) {
            setResults(JSON.parse(saved));
          }
        } catch (e) {
          console.log("Failed to load results from storage", e);
        }
      };
      loadResults();
    }
  }, [route.params]);

  const clearResults = async () => {
    try {
      await AsyncStorage.removeItem("swipeResults");
      setResults({ liked: [], disliked: [] });
      navigation.navigate("Deck");
    } catch (e) {
      console.log("Failed to clear results", e);
    }
  };

  const renderUser = ({ item }: { item: User }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.picture.large }} style={styles.avatar} />
      <Text style={styles.name}>
        {item.name.first} {item.name.last}
      </Text>
      <Text style={styles.location}>
        {item.location.city}, {item.location.country}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Summary</Text>

      {/* ✅ Liked Section with Count */}
      <Text style={styles.sectionTitle}>
        Liked ({results.liked.length})
      </Text>
      {results.liked.length > 0 ? (
        <FlatList
          data={results.liked}
          keyExtractor={(item) => item.login.uuid}
          renderItem={renderUser}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      ) : (
        <Text style={styles.emptyText}>No liked users</Text>
      )}

      {/* ✅ Disliked Section with Count */}
      <Text style={styles.sectionTitle}>
        Disliked ({results.disliked.length})
      </Text>
      {results.disliked.length > 0 ? (
        <FlatList
          data={results.disliked}
          keyExtractor={(item) => item.login.uuid}
          renderItem={renderUser}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      ) : (
        <Text style={styles.emptyText}>No disliked users</Text>
      )}

      <TouchableOpacity style={styles.button} onPress={clearResults}>
        <Text style={styles.buttonText}>Restart Deck</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SummaryScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: "600", marginVertical: 10 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginRight: 10,
    alignItems: "center",
    width: 150,
  },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 5 },
  name: { fontSize: 16, fontWeight: "bold", textAlign: "center" },
  location: { fontSize: 12, color: "gray", textAlign: "center" },
  emptyText: { fontSize: 14, color: "gray", marginVertical: 10 },
  button: {
    marginTop: 30,
    alignSelf: "center",
    backgroundColor: "#007bff",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
