

A Tinder-style swipe deck built with **React Native** and **Expo**.  
Users can swipe left to dislike or right to like. After all cards are swiped, a summary screen shows the counts of likes and dislikes.

---

 Features
- Swipeable user cards (like/dislike)
- Summary screen with liked/disliked users
- Data persistence using AsyncStorage
- Renders only top 3 cards for better performance
- Built with React Native, Expo, and Reanimated

---

 Installation

1. Clone the repository:
   ```bash
     clone the repositary
   cd SwipeableDeck
   npm install
   npx expo start
  To run  in mobile npx expo start (scan th qr in expo go app)
  To run  in  desktop npx expo start --web


  Gesture & Animation Approach

I used React Native Gesture Handler and Reanimated for smooth swipe animations because:

They provide native driver support, ensuring 60 FPS animations.

Gestures like “swipe left/right” can be easily tracked using PanGestureHandler.

Reanimated allows declarative animation logic, which avoids performance bottlenecks in the JS thread.

Why this approach:
Alternatives like Animated API (built-in) were less performant for continuous gestures. Reanimated + Gesture Handler offered better fluidity and control for cancel/complete states of swipes.




Hooks & Component Structure

useUsers (Custom Hook): Handles user data fetching from Random User API and caching using AsyncStorage.

SwipeableCard Component: Manages gesture detection, animation, and swipe logic for each card.

DeckScreen: Controls the card stack, maintains the list of liked/disliked users, and navigates to the summary screen.

SummaryScreen: Displays liked/disliked users and provides “Start Over” functionality.

This separation ensures a clean, maintainable architecture, with each file having a single responsibility.





Trade-offs & Edge Cases

Trade-off: Limited number of users fetched at once (10–15). This avoids performance drops but means users must restart to fetch new data.

Edge Case Handling:

Prevented crash when there are no cards left by checking swipe index before navigating.

Handled AsyncStorage read/write errors gracefully using try/catch.

Restricted render to top 3 cards for performance optimization on low-end devices.