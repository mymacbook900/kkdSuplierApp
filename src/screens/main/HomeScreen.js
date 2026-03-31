import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, TextInput, useWindowDimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Search } from 'lucide-react-native';

import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import colors from '../../constants/colors';
import fonts from '../../constants/fonts';
import Toast from 'react-native-toast-message';
import {
  addToCart,
  decrementCartItem,
  incrementCartItem,
  removeFromCart,
  selectCartSummary,
} from '../../redux/slices/cartSlice';
import { selectUnreadNotificationsCount } from '../../redux/slices/notificationsSlice';
import { selectUnreadChatCount } from '../../redux/slices/chatSlice';

const HomeScreen = ({ navigation }) => {
  const { width: screenWidth } = useWindowDimensions();
  const sliderRef = useRef(null);
  const autoSlideRef = useRef(null);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const products = useSelector((state) => state.products.items);
  const cartItems = useSelector((state) => state.cart.items);
  const unreadNotifications = useSelector(selectUnreadNotificationsCount);
  const unreadChats = useSelector(selectUnreadChatCount);
  const { totalItems } = useSelector(selectCartSummary);
  const [search, setSearch] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [sliderViewportWidth, setSliderViewportWidth] = useState(screenWidth);

  const heroSlides = useMemo(
    () => [
      {
        id: 'hero-1',
        image: require('../../assets/images/slide_one.jpg'),
        tag: 'Farm Fresh Deals',
        title: 'Harvest Season Specials',
        subtitle: 'Best quality products, directly curated for your daily business.',
      },
      {
        id: 'hero-2',
        image: require('../../assets/images/slideTwo.png'),
        tag: 'Limited Offer',
        title: 'Big Agriculture Sale',
        subtitle: 'Stock up quickly with premium rates and smooth doorstep supply.',
      },
    ],
    [],
  );

  const greetingName = (user?.name || 'Partner').split(' ')[0];
  const sliderPageWidth = Math.round(sliderViewportWidth || screenWidth);
  const sliderCardWidth = Math.max(sliderPageWidth - 80, 264);
  const sliderGap = 10;
  const sliderSnapInterval = sliderCardWidth + sliderGap;
  const sliderSideInset = Math.max((sliderPageWidth - sliderCardWidth) / 2, 0);

  useEffect(() => {
    setSliderViewportWidth(screenWidth);
  }, [screenWidth]);

  const clearAutoSlide = useCallback(() => {
    if (autoSlideRef.current) {
      clearInterval(autoSlideRef.current);
      autoSlideRef.current = null;
    }
  }, []);

  const startAutoSlide = useCallback(() => {
    clearAutoSlide();
    autoSlideRef.current = setInterval(() => {
      setActiveSlide((prevSlide) => {
        const nextSlide = (prevSlide + 1) % heroSlides.length;
        sliderRef.current?.scrollToOffset({
          offset: sliderSnapInterval * nextSlide,
          animated: true,
        });
        return nextSlide;
      });
    }, 4600);
  }, [clearAutoSlide, heroSlides.length, sliderSnapInterval]);

  useEffect(() => {
    startAutoSlide();
    return () => clearAutoSlide();
  }, [startAutoSlide, clearAutoSlide]);

  const filteredProducts = useMemo(() => {
    if (!search.trim()) {
      return products;
    }

    const normalizedSearch = search.toLowerCase();
    return products.filter((item) => {
      const searchableText = `${item.name} ${item.unit} ${(item.categories || []).join(' ')}`.toLowerCase();
      return searchableText.includes(normalizedSearch);
    });
  }, [products, search]);

  const cartQtyByProductId = useMemo(
    () =>
      cartItems.reduce((acc, item) => {
        acc[item.productId] = item.quantity;
        return acc;
      }, {}),
    [cartItems],
  );

  const handleAddToCart = (item) => {
    dispatch(addToCart({ productId: item.id, quantity: 1 }));
    Toast.show({
      type: 'success',
      text1: 'Added to Cart',
      text2: `${item.name} has been added.`,
    });
  };

  const handleIncrementFromCard = (productId) => {
    dispatch(incrementCartItem(productId));
  };

  const handleDecrementFromCard = (productId, quantity) => {
    if (quantity <= 1) {
      dispatch(removeFromCart(productId));
      return;
    }

    dispatch(decrementCartItem(productId));
  };

  const handleSlideChange = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const currentSlide = Math.round(offsetX / sliderSnapInterval);
    const boundedSlide = Math.max(0, Math.min(currentSlide, heroSlides.length - 1));
    setActiveSlide(boundedSlide);
  };

  const renderHeroSlide = ({ item, index }) => (
    <View style={[styles.heroSlide, { width: sliderCardWidth }]}> 
      <Image source={item.image} style={styles.heroImage} resizeMode="cover" />
      <View style={styles.heroShadeMain} />
      <View style={styles.heroShadeBottom} />
      <View style={styles.heroContentWrap}>
        <View style={styles.heroTagPill}>
          <Text style={styles.heroTagText}>{item.tag}</Text>
        </View>
        <Text style={styles.heroTitleText} numberOfLines={2}>
          {index === 0 ? `Hi ${greetingName}, ${item.title}` : item.title}
        </Text>
        <Text style={styles.heroSubtitleText} numberOfLines={2}>
          {item.subtitle}
        </Text>
      </View>
    </View>
  );

  const renderProduct = ({ item }) => {
    const currentQty = cartQtyByProductId[item.id] || 0;

    return (
    <TouchableOpacity
      style={styles.productCardWrapper}
      activeOpacity={0.92}
      onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}
    >
      <Card style={styles.productCard}>
        <View style={styles.cardGlow} />
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: item.image }}
            style={styles.productImage}
            defaultSource={require('../../assets/icons/Logo.png')}
            progressiveRenderingEnabled={true}
          />
          <View style={styles.imageGradient} />
        </View>

        <View style={styles.productInfo}>
          <View style={styles.textContent}>
            <Text style={styles.productName} numberOfLines={2} ellipsizeMode="tail">
              {item.name}
            </Text>
            <Text style={styles.productUnit} numberOfLines={1} ellipsizeMode="tail">
              {item.unit}
            </Text>
          </View>

          <View style={styles.priceSection}>
            <View>
              <Text style={styles.priceLabel}>Net Price</Text>
              <Text style={styles.productPrice} numberOfLines={1}>
                ₹{item.price.toLocaleString()}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.cardFooterRow}>
          {currentQty > 0 ? (
            <View style={styles.qtyControlWrap}>
              <TouchableOpacity
                style={styles.qtyActionButton}
                activeOpacity={0.8}
                onPress={() => handleDecrementFromCard(item.id, currentQty)}
              >
                <Text style={styles.qtyActionText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyCountText}>{currentQty}</Text>
              <TouchableOpacity
                style={styles.qtyActionButton}
                activeOpacity={0.8}
                onPress={() => handleIncrementFromCard(item.id)}
              >
                <Plus size={14} color={colors.textLight} strokeWidth={2.8} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.addButton} activeOpacity={0.7} onPress={() => handleAddToCart(item)}>
              <Plus size={16} color={colors.textLight} strokeWidth={2.8} />
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          )}
        </View>
      </Card>
    </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        user={user}
        onPressChat={() => navigation.navigate('Chat')}
        onPressNotifications={() => navigation.navigate('Notifications')}
        onPressCart={() => navigation.navigate('Cart')}
        unreadChats={unreadChats}
        unreadNotifications={unreadNotifications}
        cartCount={totalItems}
      />

      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.bannerContainer}>
              <View style={styles.bannerOrbTop} />
              <View style={styles.bannerOrbBottom} />

              <View style={styles.heroHeaderRow}>
                <View>
                  <Text style={styles.heroEyebrow}>Top Picks For You</Text>
                  <Text style={styles.heroMainTitle}>Premium Marketplace</Text>
                </View>
                <View style={styles.heroLiveDotWrap}>
                  <View style={styles.heroLiveDot} />
                  <Text style={styles.heroLiveText}>Live</Text>
                </View>
              </View>

              <View
                style={styles.heroSliderViewport}
                onLayout={({ nativeEvent }) => {
                  const measuredWidth = nativeEvent.layout.width;
                  if (Math.abs(measuredWidth - sliderViewportWidth) > 1) {
                    setSliderViewportWidth(measuredWidth);
                  }
                }}
              >
                <FlatList
                  ref={sliderRef}
                  data={heroSlides}
                  keyExtractor={(item) => item.id}
                  renderItem={renderHeroSlide}
                  style={styles.heroSlider}
                  ItemSeparatorComponent={() => <View style={{ width: sliderGap }} />}
                  horizontal
                  bounces={false}
                  showsHorizontalScrollIndicator={false}
                  onMomentumScrollEnd={handleSlideChange}
                  onScrollBeginDrag={clearAutoSlide}
                  onScrollEndDrag={startAutoSlide}
                  decelerationRate="fast"
                  snapToAlignment="start"
                  snapToInterval={sliderSnapInterval}
                  disableIntervalMomentum
                  contentContainerStyle={[
                    styles.heroSliderContent,
                    { paddingHorizontal: sliderSideInset },
                  ]}
                  getItemLayout={(_, index) => ({
                    length: sliderSnapInterval,
                    offset: sliderSnapInterval * index,
                    index,
                  })}
                />
              </View>

              <View style={styles.paginationWrap}>
                {heroSlides.map((slide, index) => {
                  const isActive = index === activeSlide;
                  return <View key={slide.id} style={[styles.paginationDot, isActive && styles.paginationDotActive]} />;
                })}
              </View>
            </View>

            <TouchableOpacity 
              style={styles.searchContainer} 
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Search')}
            >
              <View style={styles.searchIcon}>
                <Search size={20} color={colors.orange} />
              </View>
              <Text style={styles.searchPlaceholderText}>Search products, brands...</Text>
            </TouchableOpacity>

            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Available Products</Text>
              <Text style={styles.sectionCount}>{filteredProducts.length} items</Text>
            </View>
          </>
        }
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        numColumns={2}
        contentContainerStyle={styles.productList}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        scrollIndicatorInsets={{ right: 1 }}
        maxToRenderPerBatch={8}
        updateCellsBatchingPeriod={50}
        initialNumToRender={8}
        removeClippedSubviews={true}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No products found for this search.</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF8EF',
  },
  bannerContainer: {
    width: '100%',
    backgroundColor: '#1F7D46',
    alignItems: 'center',
    paddingTop: 14,
    paddingBottom: 16,
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
    shadowColor: '#0F4A29',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.31,
    shadowRadius: 18,
    elevation: 11,
    overflow: 'hidden',
  },
  bannerOrbTop: {
    position: 'absolute',
    top: -28,
    right: -18,
    width: 146,
    height: 146,
    borderRadius: 73,
    backgroundColor: 'rgba(202, 255, 218, 0.22)',
  },
  bannerOrbBottom: {
    position: 'absolute',
    bottom: -58,
    left: -35,
    width: 164,
    height: 164,
    borderRadius: 82,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  heroHeaderRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  heroEyebrow: {
    fontSize: 11,
    color: '#D5FFE3',
    textTransform: 'uppercase',
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  heroMainTitle: {
    marginTop: 3,
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '900',
  },
  heroLiveDotWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(224, 255, 235, 0.25)',
    borderWidth: 1,
    borderColor: 'rgba(227, 255, 236, 0.4)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  heroLiveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#D5FF17',
    marginRight: 6,
  },
  heroLiveText: {
    color: '#ECFFF3',
    fontWeight: '700',
    fontSize: 12,
  },
  heroSlide: {
    height: 198,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: '#145230',
    borderWidth: 1,
    borderColor: 'rgba(241, 255, 246, 0.38)',
    shadowColor: '#052D18',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.34,
    shadowRadius: 13,
    elevation: 9,
  },
  heroSlider: {
    width: '100%',
  },
  heroSliderViewport: {
    width: '100%',
  },
  heroSliderContent: {
    alignItems: 'center',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroShadeMain: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
    backgroundColor: 'rgba(2, 29, 16, 0.28)',
  },
  heroShadeBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 136,
    backgroundColor: 'rgba(0, 34, 19, 0.7)',
  },
  heroContentWrap: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
  },
  heroTagPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(244, 255, 248, 0.2)',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(245, 255, 249, 0.48)',
    paddingHorizontal: 11,
    paddingVertical: 5,
    marginBottom: 10,
  },
  heroTagText: {
    color: '#F2FFF6',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  heroTitleText: {
    color: '#FFFFFF',
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '900',
    letterSpacing: 0.2,
  },
  heroSubtitleText: {
    marginTop: 6,
    color: '#E0FFEA',
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
  paginationWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(231, 255, 240, 0.43)',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    width: 23,
    borderRadius: 999,
    backgroundColor: '#ECFFF3',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.82)',
    marginHorizontal: 14,
    marginVertical: 13,
    marginTop: 15,
    borderRadius: 20,
    paddingHorizontal: 14,
    height: 58,
    shadowColor: '#2F7D4C',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(128, 198, 151, 0.44)',
  },
  searchIcon: {
    marginRight: 12,
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(53, 157, 97, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchPlaceholderText: {
    flex: 1,
    fontSize: 15,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  sectionHeaderRow: {
    marginHorizontal: 14,
    marginBottom: 12,
    marginTop: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#10482A',
    letterSpacing: 0.15,
  },
  sectionCount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3F885E',
    backgroundColor: 'rgba(94, 172, 122, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  productList: {
    padding: 14,
    paddingTop: 0,
    paddingBottom: 28,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  productCardWrapper: {
    width: '48.2%',
  },
  productCard: {
    width: '100%',
    height: 322,
    marginHorizontal: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderRadius: 25,
    shadowColor: '#1A5F38',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(130, 201, 158, 0.32)',
  },
  cardGlow: {
    position: 'absolute',
    top: -30,
    right: -24,
    width: 94,
    height: 94,
    borderRadius: 47,
    backgroundColor: 'rgba(182, 239, 202, 0.3)',
    zIndex: 1,
  },
  imageContainer: {
    width: '100%',
    height: 132,
    backgroundColor: '#F3FBF6',
  },
  productImage: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(43, 133, 84, 0.05)',
  },
  imageGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 48,
    backgroundColor: 'rgba(8, 62, 34, 0.28)',
  },
  productInfo: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 6,
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  textContent: {
    marginBottom: 8,
  },
  productName: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '800',
    lineHeight: 19,
    marginBottom: 6,
    letterSpacing: 0,
  },
  productUnit: {
    fontSize: 11,
    color: '#5A7B69',
    fontWeight: '600',
    lineHeight: 15,
  },
  priceSection: {
    marginBottom: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
  },
  priceLabel: {
    fontSize: 10,
    color: '#4D8961',
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  productPrice: {
    fontSize: 23,
    color: '#166E3E',
    fontWeight: '900',
    letterSpacing: 0.25,
  },
  cardFooterRow: {
    paddingHorizontal: 14,
    paddingBottom: 13,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyControlWrap: {
    width: '100%',
    height: 42,
    borderRadius: 13,
    backgroundColor: '#1D7E47',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: 'rgba(233, 255, 241, 0.38)',
    shadowColor: '#1D6840',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  qtyActionButton: {
    width: 32,
    height: 31,
    borderRadius: 9,
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyActionText: {
    color: colors.textLight,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 20,
  },
  qtyCountText: {
    color: colors.textLight,
    fontSize: 15,
    fontWeight: '800',
    minWidth: 18,
    textAlign: 'center',
  },
  addButton: {
    backgroundColor: '#1D7E47',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 42,
    width: '100%',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'rgba(233, 255, 241, 0.36)',
    shadowColor: '#1D6840',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  addButtonText: {
    color: colors.textLight,
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 0.2,
    marginLeft: 5,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    color: '#4C8860',
    fontSize: fonts.sizes.medium,
    fontWeight: '600',
  },
});

export default HomeScreen;
