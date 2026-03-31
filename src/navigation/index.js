import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';

import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import ViewCartBar from '../components/common/ViewCartBar';
import { checkAuthStatus } from '../redux/slices/authSlice';
import SplashScreen from '../screens/SplashScreen';

const AppNavigator = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const [isSplashDelayDone, setIsSplashDelayDone] = useState(false);
  const [hasCheckedInitialAuth, setHasCheckedInitialAuth] = useState(false);

  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setIsSplashDelayDone(true);
    }, 2500);

    dispatch(checkAuthStatus()).finally(() => {
      setHasCheckedInitialAuth(true);
    });

    return () => {
      clearTimeout(splashTimer);
    };
  }, [dispatch]);

  if (!isSplashDelayDone || !hasCheckedInitialAuth) {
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
