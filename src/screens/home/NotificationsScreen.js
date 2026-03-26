import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Bell, CheckCheck } from 'lucide-react-native';

import colors from '../../constants/colors';
import fonts from '../../constants/fonts';
import {
  markAllNotificationsRead,
  markNotificationRead,
} from '../../redux/slices/notificationsSlice';

const NotificationsScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.notifications.items);

  const onOpenNotification = (item) => {
    dispatch(markNotificationRead(item.id));

    if (item.targetProductId) {
      navigation.navigate('ProductDetails', { productId: item.targetProductId });
      return;
    }

    if (item.type === 'cart') {
      navigation.navigate('Cart');
      return;
    }

    navigation.navigate('HomeMain');
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Recent Updates</Text>
        <TouchableOpacity style={styles.markAllButton} onPress={() => dispatch(markAllNotificationsRead())}>
          <CheckCheck size={16} color={colors.primary} />
          <Text style={styles.markAllText}>Mark all read</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.itemCard} onPress={() => onOpenNotification(item)}>
            <View style={[styles.iconWrap, !item.isRead && styles.unreadIconWrap]}>
              <Bell size={18} color={item.isRead ? colors.textSecondary : colors.primary} />
            </View>
            <View style={styles.itemContent}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemMessage}>{item.message}</Text>
              <Text style={styles.timeText}>{new Date(item.createdAt).toLocaleString()}</Text>
            </View>
            {!item.isRead && <View style={styles.unreadDot} />}
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>No notifications available</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    color: colors.text,
    fontWeight: '900',
    fontSize: fonts.sizes.large,
  },
  markAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: `${colors.primary}14`,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  markAllText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: fonts.sizes.small,
  },
  listContent: {
    padding: 14,
  },
  itemCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.secondary,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  unreadIconWrap: {
    backgroundColor: `${colors.primary}1A`,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    color: colors.text,
    fontWeight: '700',
    fontSize: fonts.sizes.base,
  },
  itemMessage: {
    marginTop: 3,
    color: colors.textSecondary,
    fontSize: fonts.sizes.small,
    lineHeight: 18,
  },
  timeText: {
    marginTop: 5,
    color: colors.textSecondary,
    fontSize: 11,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    alignSelf: 'center',
    marginLeft: 8,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 90,
  },
  emptyText: {
    color: colors.textSecondary,
  },
});

export default NotificationsScreen;
