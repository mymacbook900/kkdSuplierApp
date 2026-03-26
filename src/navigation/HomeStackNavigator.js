import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/main/HomeScreen';
import ProductDetailsScreen from '../screens/home/ProductDetailsScreen';
import CartScreen from '../screens/home/CartScreen';
import BillingDetailsScreen from '../screens/home/BillingDetailsScreen';
import PaymentScreen from '../screens/home/PaymentScreen';
import NotificationsScreen from '../screens/home/NotificationsScreen';
import ChatScreen from '../screens/home/ChatScreen';
import ChatThreadScreen from '../screens/home/ChatThreadScreen';
import SearchScreen from '../screens/home/SearchScreen';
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

const HomeStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Cart" component={CartScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="BillingDetails"
        component={BillingDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Payment" component={PaymentScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ title: 'Notifications' }}
      />
      <Stack.Screen name="Chat" component={ChatScreen} options={{ title: 'Chats' }} />
      <Stack.Screen
        name="ChatThread"
        component={ChatThreadScreen}
        options={({ route }) => ({ title: route.params?.name || 'Conversation' })}
      />
      <Stack.Screen name="Search" component={SearchScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;
