module.exports = {
  preset: 'react-native',
  setupFiles: ['./jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|@react-native-async-storage|react-redux|@reduxjs/toolkit|redux|immer|reselect|react-native-toast-message|react-native-svg|lucide-react-native)/)',
  ],
};
