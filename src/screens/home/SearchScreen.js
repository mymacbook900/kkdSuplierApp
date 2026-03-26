import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import { ArrowLeft, Search as SearchIcon, X, Clock, TrendingUp, Filter, ShoppingBag } from 'lucide-react-native';
import { useSelector } from 'react-redux';
import colors from '../../constants/colors';

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState(['Mustard Seeds', 'Organic Fertilizers', 'Drip Irrigation']);
  const products = useSelector(state => state.products.items);
  
  const filteredProducts = query.trim().length > 0 
    ? products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
    : [];

  const handleSearch = (txt) => {
    setQuery(txt);
  };

  const clearSearch = () => {
    setQuery('');
  };

  const trendingCategories = ['Seeds', 'Fertilizer', 'Pesticide', 'Tools'];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.searchBarContainer}>
          <SearchIcon size={20} color={colors.primary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products, brands..."
            value={query}
            onChangeText={handleSearch}
            autoFocus
            placeholderTextColor="#999"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={clearSearch}>
              <X size={18} color="#999" />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Filter size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        {query.length === 0 ? (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Searches</Text>
                <TouchableOpacity onPress={() => setRecentSearches([])}>
                  <Text style={styles.clearAllText}>Clear All</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.recentList}>
                {recentSearches.map((item, idx) => (
                  <TouchableOpacity key={idx} style={styles.recentItem} onPress={() => setQuery(item)}>
                    <Clock size={16} color="#999" />
                    <Text style={styles.recentItemText}>{item}</Text>
                  </TouchableOpacity>
                ))}
                {recentSearches.length === 0 && <Text style={styles.emptyText}>No recent searches</Text>}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Trending Categories</Text>
              <View style={styles.trendingList}>
                {trendingCategories.map((item, idx) => (
                  <TouchableOpacity key={idx} style={styles.trendingChip}>
                    <TrendingUp size={14} color={colors.primary} style={{ marginRight: 6 }} />
                    <Text style={styles.trendingText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
        ) : (
          <FlatList
            data={filteredProducts}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.resultsContainer}
            renderItem={({ item }) => (
              <TouchableOpacity 
                style={styles.resultItem} 
                onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}
              >
                <View style={styles.resultImagePlaceholder}>
                  <ShoppingBag size={24} color={colors.primary} />
                </View>
                <View style={styles.resultContent}>
                  <Text style={styles.resultName}>{item.name}</Text>
                  <Text style={styles.resultCategory}>{item.category} • {item.brand || 'KKD Original'}</Text>
                  <Text style={styles.resultPrice}>₹{item.price}</Text>
                </View>
                <TouchableOpacity style={styles.addToCartSmall}>
                  <X size={20} color="#FFF" style={{ transform: [{ rotate: '45deg' }] }} />
                </TouchableOpacity>
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <View style={styles.emptyResults}>
                <SearchIcon size={60} color="#EEE" strokeWidth={1.5} />
                <Text style={styles.noResultsText}>No results found for "{query}"</Text>
                <Text style={styles.noResultsSub}>Try a different keyword or category</Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBarContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3FBF5',
    marginHorizontal: 12,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 48,
    borderWidth: 1,
    borderColor: '#E8F1EB',
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    marginLeft: 8,
    fontWeight: '600',
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  section: {
    padding: 24,
    borderBottomWidth:1,
    borderBottomColor: '#F5F5F5',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  clearAllText: {
    fontSize: 12,
    color: colors.error,
    fontWeight: '800',
  },
  recentList: {
    gap: 16,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recentItemText: {
    fontSize: 15,
    color: colors.textSecondary,
    marginLeft: 12,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 14,
    color: '#CCC',
    fontStyle: 'italic',
  },
  trendingList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 16,
  },
  trendingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FBF9',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  trendingText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  resultsContainer: {
    padding: 20,
  },
  resultItem: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#FFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    marginBottom: 12,
    alignItems: 'center',
  },
  resultImagePlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 14,
    backgroundColor: '#F0F7F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  resultContent: {
    flex: 1,
  },
  resultName: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.text,
  },
  resultCategory: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
    fontWeight: '600',
  },
  resultPrice: {
    fontSize: 16,
    fontWeight: '900',
    color: colors.primary,
    marginTop: 4,
  },
  addToCartSmall: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyResults: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginTop: 20,
  },
  noResultsSub: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    fontWeight: '500',
  },
});

import { ScrollView } from 'react-native';

export default SearchScreen;
