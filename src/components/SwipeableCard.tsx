// src/components/SwipeableCard.tsx
import React from "react";
import { Text, Image, StyleSheet, Dimensions } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
} from "react-native-reanimated";
import { User } from "../hooks/useUsers";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface SwipeableCardProps {
  user: User;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  stackIndex?: number; // 0 = top card, 1 = next, etc.
}

const SwipeableCard: React.FC<SwipeableCardProps> = ({
  user,
  onSwipeLeft,
  onSwipeRight,
  stackIndex = 0,
}) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd(() => {
      if (translateX.value > 100 && onSwipeRight) {
        translateX.value = withSpring(SCREEN_WIDTH);
        onSwipeRight();
      } else if (translateX.value < -100 && onSwipeLeft) {
        translateX.value = withSpring(-SCREEN_WIDTH);
        onSwipeLeft();
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${interpolate(translateX.value, [-200, 200], [-15, 15])}deg` },
    ],
    // Scale slightly for stacked cards
    scale: withSpring(stackIndex === 0 ? 1 : 1 - stackIndex * 0.05),
    zIndex: 10 - stackIndex,
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <Image source={{ uri: user.picture.large }} style={styles.avatar} />
        <Text style={styles.name}>
          {user.name.first} {user.name.last}
        </Text>
        <Text style={styles.location}>
          {user.location.city}, {user.location.country}
        </Text>
      </Animated.View>
    </GestureDetector>
  );
};

export default SwipeableCard;

const styles = StyleSheet.create({
  card: {
    position: "absolute",
    width: "90%",
    alignSelf: "center",
    top: 50,
    padding: 20,
    borderRadius: 10,
    backgroundColor: "#fff",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: "bold" },
  location: { fontSize: 14, color: "gray" },
});
