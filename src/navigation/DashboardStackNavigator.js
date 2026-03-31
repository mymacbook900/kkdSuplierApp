import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DashboardScreen from '../screens/main/DashboardScreen';
import VisitScreen from '../screens/dashboard/VisitScreen';
import OrderFormScreen from '../screens/dashboard/OrderFormScreen';
import CommitmentScreen from '../screens/dashboard/CommitmentScreen';
import SupportScreen from '../screens/dashboard/SupportScreen';
import MeetingScreen from '../screens/dashboard/MeetingScreen';
import AttendanceScreen from '../screens/dashboard/AttendanceScreen';
import DailyReportScreen from '../screens/dashboard/DailyReportScreen';
import TeamScreen from '../screens/dashboard/TeamScreen';
import colors from '../constants/colors';

const Stack = createNativeStackNavigator();

const screenOptions = {
  headerStyle: {
    backgroundColor: '#fff',
  },
  headerTintColor: colors.primary,
  headerTitleStyle: {
    fontWeight: '800',
    fontSize: 18,
  },
  headerShadowVisible: false,
};

const DashboardStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen 
        name="DashboardMain" 
        component={DashboardScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Visit" 
        component={VisitScreen} 
        options={{ title: 'Customer Visit' }} 
      />
      <Stack.Screen 
        name="OrderAction" 
        component={OrderFormScreen} 
        options={{ title: 'Create Order' }} 
      />
      <Stack.Screen 
        name="Commitment" 
        component={CommitmentScreen} 
        options={{ title: 'Commitments' }} 
      />
      <Stack.Screen 
        name="Support" 
        component={SupportScreen} 
        options={{ title: 'Support Center' }} 
      />
      <Stack.Screen 
        name="Meetings" 
        component={MeetingScreen} 
        options={{ title: 'Meeting Schedule' }} 
      />
      <Stack.Screen 
        name="Attendance" 
        component={AttendanceScreen} 
        options={{ title: 'Attendance Log' }} 
      />
      <Stack.Screen 
        name="DailyReport" 
        component={DailyReportScreen} 
        options={{ title: 'Daily Activity Report' }} 
      />
      <Stack.Screen 
        name="Team" 
        component={TeamScreen} 
        options={{ title: 'Team Directory' }} 
      />
    </Stack.Navigator>
  );
};

export default DashboardStackNavigator;
