import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Animated } from 'react-native';
import { useSelector } from 'react-redux';
import { ShoppingBag, ChevronRight } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { selectCartSummary } from '../../redux/slices/cartSlice';
import colors from '../../constants/colors';

const ViewCartBar = () => {
  const navigation = useNavigation();
  const { totalItems, subtotal } = useSelector(selectCartSummary);
  const [activeRouteName, setActiveRouteName] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (!navigation) return;

    // Initial state
    const state = navigation.getState();
    if (state) {
      let route = state.routes[state.index];
      while (route.state) {
        route = route.state.routes[route.state.index];
      }
      setActiveRouteName(route.name);
    }

    // Subscribe to state changes
    const unsubscribe = navigation.addListener('state', (e) => {
      if (e.data.state) {
        let route = e.data.state.routes[e.data.state.index];
        while (route.state) {
          route = route.state.routes[route.state.index];
        }
        setActiveRouteName(route.name);
      }
    });

    return unsubscribe;
  }, [navigation]);

  // Hidden screens
  const HIDDEN_SCREENS = ['Cart', 'BillingDetails', 'Payment', 'SplashScreen', 'Login', 'Signup'];
  const isVisible = totalItems > 0 && !HIDDEN_SCREENS.includes(activeRouteName);

  useEffect(() => {
    if (isVisible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 20,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isVisible, fadeAnim, slideAnim]);

  if (totalItems === 0 && !isVisible) {
    return null;
  }

  const handlePress = () => {
    if (navigation) {
      navigation.navigate('Home', { screen: 'Cart' });
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
          pointerEvents: isVisible ? 'auto' : 'none',
        },
      ]}
    >
      <TouchableOpacity
        style={styles.bar}
        activeOpacity={0.9}
        onPress={handlePress}
      >
        <View style={styles.leftSection}>
          <View style={styles.iconContainer}>
            <View style={styles.iconBg}>
              <ShoppingBag color={colors.textLight} size={20} />
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{totalItems}</Text>
            </View>
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.itemsCount}>{totalItems} Item{totalItems > 1 ? 's' : ''} added</Text>
            <Text style={styles.price}>₹{subtotal.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.viewCartBtn}>
          <Text style={styles.btnText}>View Cart</Text>
          <ChevronRight color={colors.textLight} size={18} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 100 : 85,
    left: 12,
    right: 12,
    zIndex: 9999,
  },
  bar: {
    backgroundColor: 'rgba(27, 94, 32, 0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 10,
    position: 'relative',
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: colors.orange,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: '#1B5E20',
  },
  badgeText: {
    color: colors.textLight,
    fontSize: 10,
    fontWeight: '900',
  },
  itemsCount: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: -2,
  },
  price: {
    color: colors.textLight,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  viewCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  btnText: {
    color: colors.textLight,
    fontSize: 13,
    fontWeight: '800',
    marginRight: 2,
    textTransform: 'uppercase',
  },
});

export default ViewCartBar;
