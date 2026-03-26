import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { Calendar, CreditCard, Hash, Inbox, Package } from 'lucide-react-native';

import Card from '../../components/common/Card';
import colors from '../../constants/colors';
import fonts from '../../constants/fonts';

const formatOrderDate = (dateString) => {
  if (!dateString) {
    return 'Date N/A';
  }

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return 'Date N/A';
  }

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatAmount = (amount) => {
  const value = Number(amount);
  if (Number.isNaN(value)) {
    return '0';
  }

  return value.toLocaleString('en-IN');
};

const OrderItem = ({ item, onPress }) => {
  const getStatusMeta = (status) => {
    switch (status) {
      case 'Delivered':
        return { color: '#2E7D32', background: '#E9F7EC', border: '#B7E3C0' };
      case 'Pending':
        return { color: '#D98616', background: '#FFF7E8', border: '#FFD89A' };
      case 'Processing':
        return { color: '#1565C0', background: '#E8F1FD', border: '#B4CDF3' };
      case 'Shipped':
        return { color: '#6A1B9A', background: '#F3E9FB', border: '#D7B7EE' };
      case 'Cancelled':
        return { color: '#C62828', background: '#FDECEC', border: '#F3B8B8' };
      default:
        return { color: colors.textSecondary, background: '#F2F4F3', border: '#DDE2DF' };
    }
  };

  const statusMeta = getStatusMeta(item.status);

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={() => onPress(item)}>
      <Card style={styles.orderCard}>
        <View style={[styles.cardAccentLine, { backgroundColor: statusMeta.color }]} />

        <View style={styles.orderHeader}>
          <View style={styles.orderIdContainer}>
            <Hash size={16} color={colors.orange} />
            <Text style={styles.orderId}>{item.id}</Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusMeta.background, borderColor: statusMeta.border },
            ]}
          >
            <Text style={[styles.statusText, { color: statusMeta.color }]}>{item.status}</Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.metaChip}>
            <Calendar size={14} color={colors.textSecondary} />
            <Text style={styles.metaChipText}>{formatOrderDate(item.date)}</Text>
          </View>
          <View style={styles.metaChip}>
            <Package size={14} color={colors.textSecondary} />
            <Text style={styles.metaChipText}>{item.items} items</Text>
          </View>
          <View style={styles.metaChip}>
            <CreditCard size={14} color={colors.textSecondary} />
            <Text style={styles.metaChipText}>{item.paymentMethod || 'N/A'}</Text>
          </View>
        </View>

        <View style={styles.orderDetails}>
          <View style={styles.customerBlock}>
            <Text style={styles.detailLabel}>Customer</Text>
            <Text style={styles.detailValue}>{item.customerName}</Text>
          </View>
        </View>

        <View style={styles.orderFooter}>
          <Text style={styles.amountLabel}>Total Amount</Text>
          <Text style={styles.amountValue}>Rs. {formatAmount(item.total)}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const OrdersScreen = () => {
  const navigation = useNavigation();
  const { items: dummyOrders } = useSelector((state) => state.orders);
  const [activeTab, setActiveTab] = useState('B2B');

  const filteredOrders = dummyOrders.filter((order) => (order.orderType || 'B2B') === activeTab);
  const handleOrderPress = (order) => {
    navigation.navigate('OrderDetails', { order });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Orders</Text>
        
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleButton, activeTab === 'B2B' && styles.activeToggle]}
            onPress={() => setActiveTab('B2B')}
          >
            <Text style={[styles.toggleText, activeTab === 'B2B' && styles.activeToggleText]}>B2B</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, activeTab === 'B2C' && styles.activeToggle]}
            onPress={() => setActiveTab('B2C')}
          >
            <Text style={[styles.toggleText, activeTab === 'B2C' && styles.activeToggleText]}>B2C</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredOrders}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <OrderItem item={item} onPress={handleOrderPress} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Inbox size={48} color={colors.border} />
            <Text style={styles.emptyText}>No orders found</Text>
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
  header: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: colors.secondary,
    borderBottomWidth: 2,
    borderBottomColor: colors.border,
  },
  screenTitle: {
    fontSize: fonts.sizes.xlarge,
    fontWeight: '900',
    color: colors.primary,
    marginBottom: 20,
    letterSpacing: 0.3,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardBackground,
    borderRadius: 10,
    padding: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeToggle: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  toggleText: {
    fontSize: fonts.sizes.base,
    color: colors.textSecondary,
    fontWeight: '700',
  },
  activeToggleText: {
    color: colors.textLight,
  },
  listContainer: {
    padding: 16,
    paddingBottom: 26,
  },
  orderCard: {
    marginBottom: 14,
    backgroundColor: '#F8FFFB',
    borderColor: '#D6EEDF',
    borderWidth: 1,
    padding: 14,
    borderRadius: 20,
    shadowColor: '#0F3E1F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  cardAccentLine: {
    height: 4,
    borderRadius: 999,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E3EFE8',
  },
  orderIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderId: {
    marginLeft: 6,
    fontSize: fonts.sizes.medium,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: 0.25,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusText: {
    fontSize: fonts.sizes.small,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF6F0',
    borderWidth: 1,
    borderColor: '#D5E6DA',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  metaChipText: {
    marginLeft: 6,
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  orderDetails: {
    marginBottom: 12,
  },
  customerBlock: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2ECE6',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  detailLabel: {
    fontSize: fonts.sizes.small,
    color: colors.textSecondary,
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  detailValue: {
    fontSize: fonts.sizes.base,
    color: colors.text,
    fontWeight: '700',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#EAF5EE',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CFE2D5',
  },
  amountLabel: {
    fontSize: fonts.sizes.base,
    color: '#355645',
    fontWeight: '700',
  },
  amountValue: {
    fontSize: fonts.sizes.large,
    color: '#0E6B2F',
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    marginTop: 16,
    fontSize: fonts.sizes.medium,
    color: colors.textSecondary,
  },
});

export default OrdersScreen;
