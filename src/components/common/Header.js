import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { MessageSquare, Bell, ShoppingCart } from 'lucide-react-native';
import colors from '../../constants/colors';
import fonts from '../../constants/fonts';

const Header = ({
  user,
  onPressChat,
  onPressNotifications,
  onPressCart,
  unreadChats = 0,
  unreadNotifications = 0,
  cartCount = 0,
}) => {
  const showBadge = (count) => count > 0;
  const formatCount = (count) => (count > 9 ? '9+' : `${count}`);

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Image
          source={require('../../assets/icons/Logo.png')}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={styles.greeting}>Hello, {user?.name || 'User'}</Text>
          <Text style={styles.designation}>{user?.designation || 'Client'}</Text>
        </View>
      </View>
      <View style={styles.rightSection}>
        <TouchableOpacity style={styles.iconButton} onPress={onPressChat}>
          <MessageSquare size={22} color={styles.iconColor.color} />
          {showBadge(unreadChats) && (
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{formatCount(unreadChats)}</Text>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={onPressNotifications}>
          <Bell size={22} color={styles.iconColor.color} />
          {showBadge(unreadNotifications) && (
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{formatCount(unreadNotifications)}</Text>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={onPressCart}>
          <ShoppingCart size={22} color={styles.iconColorStrong.color} />
          {showBadge(cartCount) && (
            <View style={[styles.countBadge, styles.countBadgeCart]}>
              <Text style={styles.countText}>{formatCount(cartCount)}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: colors.primary,
    borderBottomWidth: 0,
    borderBottomColor: colors.primaryLight,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  userInfo: {
    marginLeft: 12,
  },
  greeting: {
    fontSize: fonts.sizes.medium,
    fontWeight: '800',
    color: colors.textLight,
  },
  designation: {
    fontSize: fonts.sizes.small,
    color: '#C8E6C9',
    fontWeight: '600',
    marginTop: 2,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: 16,
    position: 'relative',
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(235, 255, 242, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(232, 255, 240, 0.32)',
    borderRadius: 22,
  },
  iconColor: {
    color: '#E8FFF0',
  },
  iconColorStrong: {
    color: '#F4FFE8',
  },
  countBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    paddingHorizontal: 3,
    backgroundColor: colors.accentDark,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBadgeCart: {
    backgroundColor: '#4CAF50',
  },
  countText: {
    color: colors.textLight,
    fontSize: 9,
    fontWeight: '800',
    lineHeight: 11,
  },
});

export default Header;
