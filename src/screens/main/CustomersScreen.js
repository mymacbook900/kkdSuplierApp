import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useSelector } from 'react-redux';
import { BadgeCheck, Mail, Phone, Search, ShoppingBag, Users } from 'lucide-react-native';

import Card from '../../components/common/Card';
import colors from '../../constants/colors';
import fonts from '../../constants/fonts';

const formatLifetimeValue = (value) => {
  const amount = Number(value);
  if (Number.isNaN(amount)) {
    return '0';
  }

  return amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
};

const getStatusStyle = (status) => {
  switch (status) {
    case 'VIP':
      return { text: '#7A4D00', background: '#FFF3DE', border: '#F4CF8E' };
    case 'New':
      return { text: '#1565C0', background: '#EAF3FF', border: '#BBD6F8' };
    case 'Active':
      return { text: '#2E7D32', background: '#E9F8EC', border: '#B6E2BE' };
    default:
      return { text: colors.textSecondary, background: '#F3F5F4', border: '#DEE4E1' };
  }
};

const CustomerItem = ({ item }) => {
  const statusStyle = getStatusStyle(item.status);

  return (
    <Card style={styles.customerCard}>
      <View style={styles.topGlow} />

      <View style={styles.customerHeader}>
        <View style={styles.customerAvatar}>
          <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
        </View>

        <View style={styles.customerInfo}>
          <Text style={styles.customerName}>{item.name}</Text>
          <Text style={styles.customerMeta}>Joined {item.joinDate}</Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: statusStyle.background,
              borderColor: statusStyle.border,
            },
          ]}
        >
          <BadgeCheck size={14} color={statusStyle.text} />
          <Text style={[styles.statusText, { color: statusStyle.text }]}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.kpiRow}>
        <View style={styles.kpiCard}>
          <View style={styles.kpiIconWrap}>
            <ShoppingBag size={14} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.kpiLabel}>Total Orders</Text>
            <Text style={styles.kpiValue}>{item.totalOrders}</Text>
          </View>
        </View>

        <View style={styles.kpiCard}>
          <View style={styles.kpiIconWrap}>
            <Text style={styles.rupeeMark}>Rs</Text>
          </View>
          <View>
            <Text style={styles.kpiLabel}>Lifetime Value</Text>
            <Text style={styles.kpiValue}>Rs. {formatLifetimeValue(item.lifetimeValue)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.contactDetails}>
        <View style={styles.contactRow}>
          <Mail size={15} color={colors.orange} />
          <Text style={styles.contactText}>{item.email}</Text>
        </View>
        <View style={[styles.contactRow, styles.lastContactRow]}>
          <Phone size={15} color={colors.orange} />
          <Text style={styles.contactText}>{item.phone}</Text>
        </View>
      </View>

      <View style={styles.footerTags}>
        <View style={styles.tagPill}>
          <Text style={styles.tagText}>{item.customerType || 'B2B'}</Text>
        </View>
        <Text style={styles.addressText} numberOfLines={1}>
          {item.address}
        </Text>
      </View>
    </Card>
  );
};

const CustomersScreen = () => {
  const { items: dummyCustomers } = useSelector((state) => state.customers);
  const [activeTab, setActiveTab] = useState('B2B');
  const [search, setSearch] = useState('');

  const filteredCustomers = dummyCustomers.filter(
    (c) => (c.customerType || 'B2B') === activeTab && c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Customers</Text>
        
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

        <View style={styles.searchContainer}>
          <Search size={20} color={colors.orange} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search customers..."
            value={search}
            onChangeText={setSearch}
            placeholderTextColor={colors.textSecondary}
          />
        </View>
      </View>

      <FlatList
        data={filteredCustomers}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <CustomerItem item={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Users size={48} color={colors.border} />
            <Text style={styles.emptyText}>No customers found</Text>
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
    marginBottom: 16,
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: fonts.sizes.base,
    color: colors.text,
  },
  listContainer: {
    padding: 16,
    paddingBottom: 28,
  },
  customerCard: {
    marginBottom: 14,
    backgroundColor: '#F8FFFB',
    borderColor: '#D7EDDF',
    borderWidth: 1,
    borderRadius: 20,
    padding: 14,
    shadowColor: '#0D411F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  topGlow: {
    position: 'absolute',
    top: -16,
    right: -14,
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: 'rgba(112, 211, 138, 0.14)',
  },
  customerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  customerAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFF2DE',
    borderWidth: 1,
    borderColor: '#F4CF98',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: fonts.sizes.large,
    fontWeight: '800',
    color: colors.orange,
  },
  customerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  customerName: {
    fontSize: fonts.sizes.medium,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: 0.2,
  },
  customerMeta: {
    fontSize: fonts.sizes.small,
    color: colors.textSecondary,
    marginTop: 3,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statusText: {
    marginLeft: 5,
    fontSize: 12,
    fontWeight: '800',
  },
  kpiRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  kpiCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECF6EF',
    borderWidth: 1,
    borderColor: '#D4E6D9',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  kpiIconWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DDF0E4',
    marginRight: 8,
  },
  rupeeMark: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.primary,
  },
  kpiLabel: {
    fontSize: 11,
    color: '#5A6A61',
    fontWeight: '600',
  },
  kpiValue: {
    marginTop: 2,
    fontSize: 14,
    color: '#1C2B22',
    fontWeight: '800',
  },
  contactDetails: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2ECE6',
    padding: 12,
    borderRadius: 10,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  lastContactRow: {
    marginBottom: 0,
  },
  contactText: {
    marginLeft: 9,
    fontSize: 13,
    color: '#5A635E',
    flex: 1,
  },
  footerTags: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagPill: {
    backgroundColor: '#E2F2E8',
    borderWidth: 1,
    borderColor: '#C6E2D0',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 12,
    color: '#27613D',
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  addressText: {
    marginLeft: 9,
    flex: 1,
    fontSize: 12,
    color: '#64746B',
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

export default CustomersScreen;
