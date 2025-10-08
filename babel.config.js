// babel.config.js
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Only add extra plugins if you actually need them
      'react-native-reanimated/plugin', // for Reanimated v2+
    ],
  };
};
