import React from 'react';
import { View, Image, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import fonts from '../constants/fonts';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <View style={StyleSheet.absoluteFill}>
        <Svg height="100%" width="100%">
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#E8F5E9" stopOpacity="1" />
              <Stop offset="1" stopColor="#2E7D32" stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
        </Svg>
      </View>
      
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/icons/Logo.png')}
            style={styles.logo}
            resizeMode="cover"
          />
        </View>
        <Text style={styles.title}>Kisan Kamdhenu</Text>
        <Text style={styles.subtitle}>Smart agriculture commerce</Text>
        
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#1B5E20" />
          <Text style={styles.loaderText}>Loading your experience...</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 120,
    width: 240,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    marginBottom: 24,
  },
  logo: {
    width: 240,
    height: 240,
    borderRadius: 120,
  },
  title: {
    fontSize: fonts.sizes.xxlarge,
    fontWeight: '900',
    color: '#1B5E20',
    textAlign: 'center',
    textShadowColor: 'rgba(255, 255, 255, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    marginTop: 8,
    fontSize: fonts.sizes.medium,
    color: '#1B5E20',
    textAlign: 'center',
    fontWeight: '600',
  },
  loaderContainer: {
    marginTop: 48,
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 12,
    fontSize: fonts.sizes.small,
    color: '#1B5E20',
    fontWeight: '500',
    opacity: 0.8,
  },
});

export default SplashScreen;