import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Minus, Plus, Trash2, ShoppingBasket, ArrowRight, XCircle, ArrowLeft } from 'lucide-react-native';

import colors from '../../constants/colors';
import fonts from '../../constants/fonts';
import {
  clearCart,
  decrementCartItem,
  incrementCartItem,
  removeFromCart,
  selectCartItemsWithProducts,
  selectCartSummary,
} from '../../redux/slices/cartSlice';

const CartScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItemsWithProducts);
  const summary = useSelector(selectCartSummary);

  const onReviewBill = () => {
    if (!cartItems.length) return;
    navigation.navigate('BillingDetails');
  };

  const renderCartItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: item.product.image }} style={styles.productImage} resizeMode="cover" />
      </View>
      
      <View style={styles.itemInfo}>
        <View style={styles.itemHeader}>
          <Text numberOfLines={2} style={styles.itemName}>
            {item.product.name}
          </Text>
          <TouchableOpacity 
            onPress={() => dispatch(removeFromCart(item.productId))}
            style={styles.trashCircle}
          >
            <Trash2 size={16} color={colors.error} />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.itemUnit}>{item.product.unit}</Text>
        
        <View style={styles.priceQtyRow}>
          <Text style={styles.itemPrice}>₹{item.lineTotal.toLocaleString()}</Text>
          
          <View style={styles.qtyContainer}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => dispatch(decrementCartItem(item.productId))}
            >
              <Minus size={14} color={colors.primary} strokeWidth={3} />
            </TouchableOpacity>
            
            <Text style={styles.qtyText}>{item.quantity}</Text>
            
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => dispatch(incrementCartItem(item.productId))}
            >
              <Plus size={14} color={colors.primary} strokeWidth={3} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Basket</Text>
        <View style={{width: 40}} />
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.productId}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          cartItems.length > 0 ? (
            <View style={styles.cartInfoBox}>
              <ShoppingBasket size={20} color={colors.primary} />
              <Text style={styles.cartInfoText}>You have {cartItems.length} items ready for checkout</Text>
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <View style={styles.emptyIconCircle}>
              <ShoppingBasket size={48} color={colors.primaryLight} opacity={0.5} />
            </View>
            <Text style={styles.emptyTitle}>Basket is Empty</Text>
            <Text style={styles.emptySubtitle}>Looks like you haven't added anything yet.</Text>
            <TouchableOpacity 
              style={styles.shopNowBtn}
              onPress={() => navigation.navigate('HomeMain')}
            >
              <Text style={styles.shopNowText}>Start Shopping</Text>
              <ArrowRight size={18} color={colors.textLight} />
            </TouchableOpacity>
          </View>
        }
        renderItem={renderCartItem}
      />

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.footerGlow} />
          <View style={styles.summarySection}>
            <View style={styles.sumRow}>
              <Text style={styles.sumLabel}>Total Items</Text>
              <Text style={styles.sumVal}>{summary.totalItems}</Text>
            </View>
            <View style={[styles.sumRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalVal}>₹{summary.subtotal.toLocaleString()}</Text>
            </View>
          </View>

          <View style={styles.btnRow}>
            <TouchableOpacity 
              style={styles.clearBtn} 
              onPress={() => dispatch(clearCart())}
            >
              <XCircle size={18} color={colors.primary} style={{marginRight: 4}} />
              <Text style={styles.clearBtnText}>Clear</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.checkoutBtn} onPress={onReviewBill}>
              <Text style={styles.checkoutText}>Review Order</Text>
              <ArrowRight size={20} color={colors.textLight} />
            </TouchableOpacity>
          </View>
        </View>
      )}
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
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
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
  listContent: {
    padding: 16,
    paddingBottom: 180,
  },
  cartInfoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(27, 94, 32, 0.06)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(27, 94, 32, 0.1)',
  },
  cartInfoText: {
    marginLeft: 8,
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
  },
  itemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    marginBottom: 16,
    flexDirection: 'row',
    shadowColor: '#1B5E20',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(27, 94, 32, 0.05)',
  },
  imageWrapper: {
    backgroundColor: '#F1F8F4',
    borderRadius: 16,
    padding: 4,
  },
  productImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    lineHeight: 20,
  },
  trashCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFF1F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  itemUnit: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  priceQtyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.primary,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F8F4',
    borderRadius: 12,
    padding: 4,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  qtyText: {
    marginHorizontal: 12,
    fontSize: 15,
    fontWeight: '800',
    color: colors.text,
    minWidth: 15,
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 20,
  },
  footerGlow: {
    position: 'absolute',
    top: -2,
    left: '20%',
    right: '20%',
    height: 4,
    backgroundColor: colors.primary,
    opacity: 0.1,
    borderRadius: 2,
  },
  summarySection: {
    marginBottom: 20,
  },
  sumRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sumLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  sumVal: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '700',
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  totalVal: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.primary,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 12,
  },
  clearBtn: {
    paddingHorizontal: 16,
    height: 56,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: colors.primary + '30',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  clearBtnText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 15,
  },
  checkoutBtn: {
    flex: 1,
    height: 56,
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
  checkoutText: {
    color: colors.textLight,
    fontWeight: '800',
    fontSize: 16,
    marginRight: 8,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F1F8F4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.text,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 40,
    lineHeight: 22,
  },
  shopNowBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  shopNowText: {
    color: colors.textLight,
    fontWeight: '800',
    fontSize: 16,
    marginRight: 10,
  },
});

export default CartScreen;
