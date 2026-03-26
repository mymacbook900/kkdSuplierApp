import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, LayoutGrid, ShoppingBag, Users, User as UserIcon } from 'lucide-react-native';

import HomeStackNavigator from './HomeStackNavigator';
import OrdersStackNavigator from './OrdersStackNavigator';
import DashboardScreen from '../screens/main/DashboardScreen';
import CustomersScreen from '../screens/main/CustomersScreen';
import ProfileStackNavigator from './ProfileStackNavigator';
import colors from '../constants/colors';

const Tab = createBottomTabNavigator();

const TAB_ICON_MAP = {
  Home,
  Dashboard: LayoutGrid,
  Orders: ShoppingBag,
  Customers: Users,
  Profile: UserIcon,
};

const tabScreenOptions = ({ route }) => {
  const IconComponent = TAB_ICON_MAP[route.name];

  return {
    headerShown: false,
    tabBarIcon: ({ color, size }) => <IconComponent size={size} color={color} />,
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.textSecondary,
    tabBarStyle: {
      backgroundColor: colors.secondary,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      height: 60,
      paddingBottom: 8,
      paddingTop: 8,
      elevation: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: '500',
    },
  };
};

const MainTabNavigator = () => {
  return (
    <Tab.Navigator screenOptions={tabScreenOptions}>
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Orders" component={OrdersStackNavigator} />
      <Tab.Screen name="Customers" component={CustomersScreen} />
      <Tab.Screen name="Profile" component={ProfileStackNavigator} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
