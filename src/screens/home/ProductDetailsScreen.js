import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import { Minus, Plus, ShoppingCart, ChevronLeft, ShieldCheck, Truck } from 'lucide-react-native';

import colors from '../../constants/colors';
import fonts from '../../constants/fonts';
import { addToCart } from '../../redux/slices/cartSlice';
import { addNotification } from '../../redux/slices/notificationsSlice';

const { width } = Dimensions.get('window');

const ProductDetailsScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);
  const { productId } = route.params || {};
  const product = useSelector((state) =>
    state.products.items.find((item) => item.id === productId)
  );

  const description = useMemo(() => {
    if (!product) return '';
    return `${product.name} is a top-tier agricultural product, specially curated for high-volume B2B procurement and supply chains. Category focus: ${product.categories.join(', ')}. This lot is quality-certified and ready for immediate dispatch.`;
  }, [product]);

  const onAddToCart = () => {
    if (!product) return;

    dispatch(addToCart({ productId: product.id, quantity }));
    dispatch(
      addNotification({
        id: `NOT-${Date.now()}`,
        title: 'Basket Updated',
        message: `${product.name} (${quantity}) added to your basket.`,
        type: 'cart',
        createdAt: new Date().toISOString(),
        isRead: false,
      })
    );

    Toast.show({
      type: 'success',
      text1: 'Added to Basket',
      text2: `${quantity} x ${product.name}`,
    });
  };

  if (!product) {
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyTitle}>Product not found</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.mainImage} resizeMode="cover" />
          <TouchableOpacity style={styles.absBackBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={24} color={colors.primary} />
          </TouchableOpacity>
          <View style={styles.imageOverlay} />
        </View>

        <View style={styles.contentCard}>
          <View style={styles.topIndicator} />
          
          <View style={styles.titleRow}>
            <View style={{flex: 1}}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.unitText}>{product.unit}</Text>
            </View>
            <View style={styles.priceTag}>
              <Text style={styles.priceLabel}>Price</Text>
              <Text style={styles.priceValue}>₹{product.price.toLocaleString()}</Text>
            </View>
          </View>

          <View style={styles.categoryWrap}>
            {product.categories.map((cat) => (
              <View key={cat} style={styles.categoryChip}>
                <Text style={styles.categoryText}>{cat}</Text>
              </View>
            ))}
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Product Details</Text>
          <Text style={styles.descriptionText}>{description}</Text>

          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <ShieldCheck size={20} color={colors.primary} />
              <View style={styles.infoTexts}>
                <Text style={styles.infoTitle}>Quality Assured</Text>
                <Text style={styles.infoSub}>Certified Fresh</Text>
              </View>
            </View>
            <View style={styles.infoItem}>
              <Truck size={20} color={colors.primary} />
              <View style={styles.infoTexts}>
                <Text style={styles.infoTitle}>Fast Delivery</Text>
                <Text style={styles.infoSub}>Within 24 Hours</Text>
              </View>
            </View>
          </View>

          <View style={styles.quantitySection}>
            <Text style={styles.sectionTitle}>Select Quantity</Text>
            <View style={styles.qtyControl}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity((v) => Math.max(1, v - 1))}
              >
                <Minus size={20} color={colors.primary} strokeWidth={3} />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{quantity}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity((v) => v + 1)}>
                <Plus size={20} color={colors.primary} strokeWidth={3} />
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={{height: 120}} />
        </View>
      </ScrollView>

      <View style={styles.stickyFooter}>
        <TouchableOpacity style={styles.cartIconBtn} onPress={() => navigation.navigate('Cart')}>
          <ShoppingCart size={24} color={colors.primary} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.addMainBtn} onPress={onAddToCart}>
          <Text style={styles.addBtnText}>Add to Basket</Text>
          <View style={styles.addBtnIconWrap}>
            <Plus size={18} color={colors.textLight} strokeWidth={3} />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
  },
  imageContainer: {
    width: width,
    height: width * 0.9,
    backgroundColor: '#F5F5F5',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  absBackBtn: {
    position: 'absolute',
    top: 20,
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
    zIndex: 10,
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  contentCard: {
    marginTop: -30,
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  topIndicator: {
    width: 40,
    height: 5,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 20,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  productName: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.text,
    lineHeight: 32,
  },
  unitText: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 4,
    fontWeight: '600',
  },
  priceTag: {
    alignItems: 'flex-end',
    backgroundColor: 'rgba(27, 94, 32, 0.08)',
    padding: 10,
    borderRadius: 16,
  },
  priceLabel: {
    fontSize: 10,
    color: colors.primary,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  priceValue: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.primary,
  },
  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },
  categoryChip: {
    backgroundColor: '#F3FBF6',
    borderWidth: 1,
    borderColor: 'rgba(27, 94, 32, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  categoryText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#444',
    fontWeight: '500',
  },
  infoGrid: {
    flexDirection: 'row',
    marginTop: 24,
    gap: 16,
  },
  infoItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    padding: 12,
    borderRadius: 16,
  },
  infoTexts: {
    marginLeft: 10,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.text,
  },
  infoSub: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  quantitySection: {
    marginTop: 32,
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    alignSelf: 'flex-start',
    borderRadius: 20,
    padding: 6,
    marginTop: 8,
  },
  qtyBtn: {
    width: 44,
    height: 44,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  qtyText: {
    marginHorizontal: 20,
    fontSize: 20,
    fontWeight: '900',
    color: colors.text,
    minWidth: 25,
    textAlign: 'center',
  },
  stickyFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#F0F0F0',
    gap: 16,
  },
  cartIconBtn: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#F3FBF6',
    borderWidth: 1,
    borderColor: 'rgba(27, 94, 32, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addMainBtn: {
    flex: 1,
    height: 60,
    backgroundColor: colors.primary,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  addBtnText: {
    color: colors.textLight,
    fontSize: 18,
    fontWeight: '800',
    marginRight: 12,
  },
  addBtnIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 20,
  },
  backBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backBtnText: {
    color: colors.textLight,
    fontWeight: '700',
  },
});

export default ProductDetailsScreen;
