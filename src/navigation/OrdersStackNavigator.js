import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import OrdersScreen from '../screens/main/OrdersScreen';
import OrderDetailsScreen from '../screens/main/OrderDetailsScreen';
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

const OrdersStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="OrdersList" component={OrdersScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="OrderDetails"
        component={OrderDetailsScreen}
        options={{ title: 'Order Details' }}
      />
    </Stack.Navigator>
  );
};

export default OrdersStackNavigator;
