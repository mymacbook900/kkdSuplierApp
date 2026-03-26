import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import { ChevronRight, MapPin, PackageCheck, Receipt, ArrowLeft } from 'lucide-react-native';

import colors from '../../constants/colors';
import fonts from '../../constants/fonts';
import { selectCartItemsWithProducts, selectCartSummary } from '../../redux/slices/cartSlice';
import { formatCurrency, getCheckoutBreakdown } from '../../utils/checkout';

const BillRow = ({ label, value, isPositive = false, isTotal = false }) => (
  <View style={[styles.billRow, isTotal && styles.totalRow]}>
    <Text style={[styles.billLabel, isTotal && styles.totalLabel]}>{label}</Text>
    <Text
      style={[
        styles.billValue,
        isPositive && styles.positiveValue,
        isTotal && styles.totalValue,
      ]}
    >
      {value}
    </Text>
  </View>
);

const BillingDetailsScreen = ({ navigation }) => {
  const cartItems = useSelector(selectCartItemsWithProducts);
  const summary = useSelector(selectCartSummary);
  const user = useSelector((state) => state.auth.user);

  const bill = useMemo(() => getCheckoutBreakdown(summary.subtotal), [summary.subtotal]);

  if (!cartItems.length) {
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <TouchableOpacity style={styles.homeBtn} onPress={() => navigation.navigate('HomeMain')}>
          <Text style={styles.homeBtnText}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Summary</Text>
        <View style={{width: 40}} />
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.productId}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={styles.stepIndicator}>
              <View style={[styles.stepDot, styles.activeDot]} />
              <View style={styles.stepLine} />
              <View style={styles.stepDot} />
              <View style={styles.stepLine} />
              <View style={styles.stepDot} />
            </View>

            <View style={styles.addressSection}>
              <View style={styles.sectionHeader}>
                <MapPin size={18} color={colors.primary} />
                <Text style={styles.sectionTitle}>Delivery Address</Text>
                <TouchableOpacity>
                  <Text style={styles.changeBtnText}>Change</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.addressCard}>
                <Text style={styles.userName}>{user?.name || 'Business Partner'}</Text>
                <Text style={styles.userPhone}>+91 98765 43210</Text>
                <Text style={styles.addressText}>Warehouse 42, Green Logistic Park, Sector 12, Indore - 452001</Text>
              </View>
            </View>

            <View style={styles.itemsSection}>
              <View style={styles.sectionHeader}>
                <PackageCheck size={18} color={colors.primary} />
                <Text style={styles.sectionTitle}>Items in your Order</Text>
              </View>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View style={styles.itemBullet} />
            <View style={styles.itemMain}>
              <Text style={styles.itemName} numberOfLines={1}>{item.product.name}</Text>
              <Text style={styles.itemSub}>{item.quantity} x {formatCurrency(item.product.price)}</Text>
            </View>
            <Text style={styles.itemPrice}>{formatCurrency(item.lineTotal)}</Text>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.billSection}>
            <View style={styles.sectionHeader}>
              <Receipt size={18} color={colors.primary} />
              <Text style={styles.sectionTitle}>Price Breakdown</Text>
            </View>
            
            <View style={styles.billCard}>
              <BillRow label="Cart Subtotal" value={formatCurrency(bill.subtotal)} />
              <BillRow label="Delivery Charges" value={bill.deliveryFee ? formatCurrency(bill.deliveryFee) : 'FREE'} isPositive={!bill.deliveryFee} />
              <BillRow label="Platform Convenience Fee" value={formatCurrency(bill.platformFee)} />
              <BillRow label="Taxes & GS-T (18%)" value={formatCurrency(bill.tax)} />
              <BillRow
                label="Promotional Discount"
                value={`- ${formatCurrency(bill.discount)}`}
                isPositive={true}
              />
              <View style={styles.grandTotalContainer}>
                <View style={styles.totalDashed} />
                <BillRow label="Amount to Pay" value={formatCurrency(bill.totalPayable)} isTotal={true} />
              </View>
            </View>
            
            <View style={styles.trustBadge}>
              <Text style={styles.trustText}>Safe & Secure B2B Payments</Text>
            </View>
          </View>
        }
      />

      <View style={styles.footer}>
        <View style={styles.footerPrice}>
          <Text style={styles.footerLabel}>Grand Total</Text>
          <Text style={styles.footerVal}>{formatCurrency(bill.totalPayable)}</Text>
        </View>
        
        <TouchableOpacity
          style={styles.payBtn}
          onPress={() => navigation.navigate('Payment')}
          activeOpacity={0.9}
        >
          <Text style={styles.payBtnText}>Proceed to Payment</Text>
          <ChevronRight size={20} color={colors.textLight} strokeWidth={3} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FBF9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 150,
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    paddingHorizontal: 40,
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E0E0E0',
  },
  activeDot: {
    backgroundColor: colors.primary,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#C8E6C9',
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '800',
    color: colors.text,
    marginLeft: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  changeBtnText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  addressSection: {
    marginBottom: 30,
  },
  addressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E8F5E9',
    shadowColor: '#1B5E20',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  userName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  userPhone: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
    fontWeight: '600',
  },
  addressText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    lineHeight: 20,
  },
  itemsSection: {
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F0F5F2',
  },
  itemBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginRight: 12,
  },
  itemMain: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  itemSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.primary,
  },
  billSection: {
    marginTop: 30,
  },
  billCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E8F5E9',
    shadowColor: '#1B5E20',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  billLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  billValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '700',
  },
  positiveValue: {
    color: colors.primary,
    fontWeight: '800',
  },
  grandTotalContainer: {
    marginTop: 10,
  },
  totalDashed: {
    height: 1,
    borderWidth: 0.5,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    marginBottom: 16,
    width: '100%',
  },
  totalRow: {
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.text,
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.primary,
  },
  trustBadge: {
    marginTop: 20,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 99,
    backgroundColor: '#F1F8F4',
  },
  trustText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '700',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  footerPrice: {
    marginRight: 20,
  },
  footerLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  footerVal: {
    fontSize: 20,
    fontWeight: '900',
    color: colors.primary,
  },
  payBtn: {
    flex: 1,
    height: 56,
    backgroundColor: colors.primary,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  payBtnText: {
    color: colors.textLight,
    fontSize: 16,
    fontWeight: '800',
    marginRight: 8,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FBF9',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 20,
  },
  homeBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
  },
  homeBtnText: {
    color: colors.textLight,
    fontWeight: '700',
  },
});

export default BillingDetailsScreen;
