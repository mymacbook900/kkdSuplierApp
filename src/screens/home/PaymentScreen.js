import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
  ActivityIndicator,
  Modal,
  Animated,
  Easing,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  BadgeCheck,
  Circle,
  CircleDot,
  Lock,
  WalletCards,
  CreditCard,
  Banknote,
  Smartphone,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react-native';

import colors from '../../constants/colors';
import fonts from '../../constants/fonts';
import { clearCart, selectCartSummary } from '../../redux/slices/cartSlice';
import { addOrder } from '../../redux/slices/ordersSlice';
import { addNotification } from '../../redux/slices/notificationsSlice';
import { formatCurrency, getCheckoutBreakdown } from '../../utils/checkout';

const PAYMENT_METHODS = [
  { id: 'UPI', title: 'UPI Transfer', subtitle: 'Google Pay, PhonePe, Paytm', icon: Smartphone },
  { id: 'Card', title: 'Credit / Debit Card', subtitle: 'Visa, MasterCard, RuPay', icon: CreditCard },
  { id: 'Cash', title: 'Cash on Delivery', subtitle: 'Pay when your stock arrives', icon: Banknote },
];

const PaymentScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const summary = useSelector(selectCartSummary);
  const cartItems = useSelector((state) => state.cart.items);
  const customer = useSelector((state) => state.customers.items[0]);
  
  const [selectedMethod, setSelectedMethod] = useState('UPI');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Animations
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const bill = useMemo(() => getCheckoutBreakdown(summary.subtotal), [summary.subtotal]);

  // Handle Rotation for processing
  useEffect(() => {
    if (showModal && !isSuccess) {
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    } else {
      rotateAnim.setValue(0);
    }
  }, [showModal, isSuccess]);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const onConfirmPayment = () => {
    if (!cartItems.length || isSubmitting) return;

    setIsSubmitting(true);
    setShowModal(true);
    setIsSuccess(false);

    // Simulate payment processing logic
    setTimeout(() => {
      const orderId = `ORD-${Date.now().toString().slice(-6)}`;
      const order = {
        id: orderId,
        customerId: customer?.id || '101',
        customerName: customer?.name || 'Rahul Sharma',
        date: new Date().toISOString(),
        total: bill.totalPayable,
        status: selectedMethod === 'Cash' ? 'Pending' : 'Processing',
        items: summary.totalItems,
        paymentMethod: selectedMethod,
        orderType: customer?.customerType || 'B2B',
      };

      dispatch(addOrder(order));
      dispatch(clearCart());
      dispatch(
        addNotification({
          id: `NOT-${Date.now()}`,
          title: 'Payment Confirmed',
          message: `Order #${orderId} was successful via ${selectedMethod}.`,
          type: 'order',
          createdAt: new Date().toISOString(),
          isRead: false,
          targetOrderId: orderId,
        })
      );

      // Trigger Success UI
      setIsSuccess(true);
      
      // Start Success Animations
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();

      // Final Navigation
      setTimeout(() => {
        setShowModal(false);
        navigation.popToTop();
        const parentNavigator = navigation.getParent();
        if (parentNavigator) {
          parentNavigator.navigate('Orders');
        } else {
          navigation.navigate('HomeMain');
        }
      }, 2500);
    }, 2000);
  };

  if (!cartItems.length && !showModal) {
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <TouchableOpacity style={styles.homeBtn} onPress={() => navigation.navigate('HomeMain')}>
          <Text style={styles.homeBtnText}>Back to Home</Text>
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
        <Text style={styles.headerTitle}>Select Payment</Text>
        <View style={styles.lockIcon}>
          <Lock size={18} color={colors.primary} />
        </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.amountCard}>
          <View style={styles.amountHeader}>
            <WalletCards size={18} color="#FFF" opacity={0.8} />
            <Text style={styles.amountLabel}>Total Payable Amount</Text>
          </View>
          <Text style={styles.amountValue}>{formatCurrency(bill.totalPayable)}</Text>
          <View style={styles.tagRow}>
            <View style={styles.pill}>
              <Text style={styles.pillText}>{summary.totalItems} Items</Text>
            </View>
            <View style={styles.pill}>
              <Text style={styles.pillText}>B2B Purchase</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Preferred Payment Methods</Text>
        
        <View style={styles.methodsWrap}>
          {PAYMENT_METHODS.map((method) => {
            const isSelected = selectedMethod === method.id;
            const Icon = method.icon;

            return (
              <TouchableOpacity
                key={method.id}
                style={[styles.methodCard, isSelected && styles.methodCardActive]}
                onPress={() => setSelectedMethod(method.id)}
                activeOpacity={0.9}
              >
                <View style={[styles.iconCircle, isSelected && styles.iconCircleActive]}>
                  <Icon size={22} color={isSelected ? colors.primary : colors.textSecondary} />
                </View>
                
                <View style={styles.methodInfo}>
                  <Text style={[styles.methodTitle, isSelected && styles.methodTitleActive]}>
                    {method.title}
                  </Text>
                  <Text style={styles.methodSub}>{method.subtitle}</Text>
                </View>

                {isSelected ? (
                  <CircleDot size={22} color={colors.primary} strokeWidth={2.5} />
                ) : (
                  <Circle size={22} color="#E0E0E0" />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.safetyCard}>
          <ShieldCheck size={20} color={colors.primary} />
          <Text style={styles.safetyText}>
            Your transaction is protected with 128-bit bank-grade encryption for safe and secure B2B trade.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.confirmBtn, isSubmitting && styles.confirmBtnDisabled]}
          onPress={onConfirmPayment}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color={colors.textLight} />
          ) : (
            <>
              <Text style={styles.confirmText}>Securely Pay {formatCurrency(bill.totalPayable)}</Text>
              <BadgeCheck size={20} color={colors.textLight} style={{marginLeft: 8}} />
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* Payment Animation Modal */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {!isSuccess ? (
              <View style={styles.processingWrap}>
                <Animated.View style={{ transform: [{ rotate: rotation }] }}>
                  <Smartphone size={60} color={colors.primary} strokeWidth={1.5} />
                </Animated.View>
                <Text style={styles.processingTitle}>Processing Payment</Text>
                <Text style={styles.processingSub}>Connecting to secure gateway...</Text>
                <ActivityIndicator color={colors.primary} style={{ marginTop: 20 }} />
              </View>
            ) : (
              <View style={styles.successWrap}>
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                  <View style={styles.successCircle}>
                    <CheckCircle2 size={80} color="#FFFFFF" strokeWidth={3} />
                  </View>
                </Animated.View>
                
                <Animated.View style={{ opacity: opacityAnim, alignItems: 'center' }}>
                  <Text style={styles.successTitle}>Payment Successful!</Text>
                  <Text style={styles.successSub}>Your order has been placed.</Text>
                  
                  <View style={styles.orderPill}>
                    <Text style={styles.orderPillText}>Booking Confirmed</Text>
                  </View>
                </Animated.View>
              </View>
            )}
          </View>
        </View>
      </Modal>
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
  lockIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1F8F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  amountCard: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    padding: 24,
    marginBottom: 30,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 12,
  },
  amountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  amountLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  amountValue: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  tagRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
  pill: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  pillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  methodsWrap: {
    gap: 12,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#F0F5F2',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  methodCardActive: {
    borderColor: colors.primary,
    backgroundColor: '#F3FBF6',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  iconCircleActive: {
    backgroundColor: '#E4F4E9',
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  methodTitleActive: {
    color: colors.primary,
  },
  methodSub: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
    fontWeight: '500',
  },
  safetyCard: {
    marginTop: 30,
    flexDirection: 'row',
    backgroundColor: '#F1F8F4',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(27, 94, 32, 0.1)',
  },
  safetyText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 12,
    color: '#4C6B59',
    lineHeight: 18,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  confirmBtn: {
    height: 60,
    backgroundColor: colors.primary,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  confirmBtnDisabled: {
    opacity: 0.7,
  },
  confirmText: {
    color: colors.textLight,
    fontSize: 18,
    fontWeight: '800',
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backgroundColor: '#F8FBF9',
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
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 56, 17, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  modalContent: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 40,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 30,
  },
  processingWrap: {
    alignItems: 'center',
  },
  processingTitle: {
    marginTop: 24,
    fontSize: 22,
    fontWeight: '900',
    color: colors.text,
  },
  processingSub: {
    marginTop: 8,
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  successWrap: {
    alignItems: 'center',
  },
  successCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
  },
  successTitle: {
    marginTop: 30,
    fontSize: 26,
    fontWeight: '900',
    color: colors.text,
    textAlign: 'center',
  },
  successSub: {
    marginTop: 8,
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  orderPill: {
    marginTop: 24,
    backgroundColor: '#F1F8F4',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: 'rgba(27, 94, 32, 0.1)',
  },
  orderPillText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
});

export default PaymentScreen;
