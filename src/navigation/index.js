import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';

import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import ViewCartBar from '../components/common/ViewCartBar';
import { checkAuthStatus } from '../redux/slices/authSlice';
import SplashScreen from '../screens/SplashScreen';

const AppNavigator = () => {
  const dispatch = useDispatch();
  const { token, isLoading } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuthStatus());
  }, [dispatch]);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {token ? <MainTabNavigator /> : <AuthNavigator />}
      {token && <ViewCartBar />}
    </NavigationContainer>
  );
};

export default AppNavigator;
