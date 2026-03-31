import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ChatScreen from '../screens/home/ChatScreen';
import ChatThreadScreen from '../screens/home/ChatThreadScreen';
import colors from '../constants/colors';

const Stack = createNativeStackNavigator();

const screenOptions = {
  headerStyle: {
    backgroundColor: colors.secondary,
  },
  headerTintColor: colors.primary,
  headerTitleStyle: {
    fontWeight: '700',
  },
};

const ChatStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="ChatList" component={ChatScreen} options={{ title: 'Chats' }} />
      <Stack.Screen
        name="ChatThread"
        component={ChatThreadScreen}
        options={({ route }) => ({ title: route.params?.name || 'Conversation' })}
      />
    </Stack.Navigator>
  );
};

export default ChatStackNavigator;