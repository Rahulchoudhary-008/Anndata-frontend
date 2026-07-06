import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity, Image,
  StyleSheet, StatusBar, Dimensions, ScrollView, ActivityIndicator, Animated
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useCart } from '../context/CartContext';
import api from './Utils/api';
import { getImageUrl } from './Utils/imageUrl';
import { DAIRY_IMGS, getCategoryImg, getCategoryColor } from './Utils/dairyImages';

const { width } = Dimensions.get('window');
const CARD_W = (width - 48) / 2;

const CATEGORIES = [
  { name: 'All',    img: null },
  { name: 'Milk',   img: DAIRY_IMGS.milk },
  { name: 'Curd',   img: DAIRY_IMGS.curd },
  { name: 'Paneer', img: DAIRY_IMGS.paneer },
  { name: 'Ghee',   img: DAIRY_IMGS.ghee },
  { name: 'Butter', img: DAIRY_IMGS.butter },
  { name: 'Cheese', img: DAIRY_IMGS.cheese },
  { name: 'Cream',  img: DAIRY_IMGS.cream },
];

const SORT_OPTIONS = [
  { label: 'Default',           value: 'default' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
  { label: 'Name A–Z',          value: 'name' },
];

const ProductCard = ({ item, cartQty, addToCart, decreaseQty, navigation }) => {
  const qty = cartQty(item._id);
  const [imgErr, setImgErr] = useState(false);
  const discount = item.mrp && item.mrp > item.price
    ? Math.round(((item.mrp - item.price) / item.mrp) * 100) : 0;
  const fallbackImg = getCategoryImg(item.category);

  return (
    <View style={styles.card}>
      {discount > 0 && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{discount}% OFF</Text>
        </View>
      )}
      {/* Only image+name area navigates to ProductDetail */}
      <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('ProductDetail', { product: item })}>
        <View style={styles.imgBox}>
          {item.image && !imgErr
            ? <Image source={{ uri: getImageUrl(item.image) }} style={styles.img} resizeMode="cover" onError={() => setImgErr(true)} />
            : <Image source={fallbackImg} style={styles.img} resizeMode="cover" />
          }
        </View>
        <View style={{ padding: 10, paddingBottom: 4 }}>
          <Text style={styles.cardCat}>{item.category || 'Dairy'}</Text>
          <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
          <Text style={styles.cardUnit}>{item.unit}</Text>
        </View>
      </TouchableOpacity>
      {/* Footer with price + cart buttons — NOT wrapped in navigation touchable */}
      <View style={[styles.cardBody, { paddingTop: 4 }]}>
        <View style={styles.cardFooter}>
          <View>
            <Text style={styles.cardPrice}>₹{item.price}</Text>
            {item.mrp > item.price && <Text style={styles.cardMrp}>₹{item.mrp}</Text>}
          </View>
          {qty === 0 ? (
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => addToCart(item._id).catch(() => navigation.navigate('Login'))}
            >
              <Icon name="add" size={16} color="#4CAF50" />
              <Text style={styles.addBtnText}>ADD</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.qtyRow}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => decreaseQty(item._id)}>
                <Text style={styles.qtyBtnTxt}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNum}>{qty}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => addToCart(item._id).catch(() => {})}>
                <Text style={styles.qtyBtnTxt}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const HISTORY_KEY = 'search_history';

const Search = ({ navigation, route }) => {
  const { addToCart, decreaseQty, totalItems, cart } = useCart();
  const [query, setQuery]               = useState('');
  const [products, setProducts]         = useState([]);
  const [activeCategory, setActiveCategory] = useState(route?.params?.category || 'All');
  const [sortBy, setSortBy]             = useState('default');
  const [aiLoading, setAiLoading]       = useState(false);
  const [aiResults, setAiResults]       = useState(null);
  const [aiLabel, setAiLabel]           = useState('');
  const [searchHistory, setSearchHistory] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [headerHeight, setHeaderHeight]   = useState(140);
  const aiBannerOpacity                 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    api.get('/api/products?limit=200')
      .then(res => setProducts(res.data.products || res.data || []))
      .catch(() => {});
    AsyncStorage.getItem(HISTORY_KEY)
      .then(val => { if (val) setSearchHistory(JSON.parse(val)); })
      .catch(() => {});
  }, []);

  const saveToHistory = async (text) => {
    if (!text.trim()) return;
    const updated = [text.trim(), ...searchHistory.filter(h => h.toLowerCase() !== text.trim().toLowerCase())].slice(0, 20);
    setSearchHistory(updated);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated)).catch(() => {});
  };

  const suggestions = query.trim().length > 0
    ? searchHistory.filter(h => h.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : [];

  const handleAiSearch = async () => {
    const searchQuery = query.trim() || 'fresh dairy products';
    setShowSuggestions(false);
    if (query.trim()) saveToHistory(query.trim());
    setAiLoading(true);
    setAiResults(null);
    try {
      const res = await api.post('/api/ai/search', { query: searchQuery });
      const results = res.data.products || [];
      if (results.length === 0) {
        // AI returned nothing — fall back to showing all products
        setAiResults(null);
        setAiLabel('');
        return;
      }
      setAiResults(results);
      setAiLabel(res.data.fallback ? `Results for "${searchQuery}"` : `🤖 AI found ${results.length} match${results.length !== 1 ? 'es' : ''} for "${searchQuery}"`);
      Animated.timing(aiBannerOpacity, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    } catch {
      setAiResults(null);
      setAiLabel('');
    } finally {
      setAiLoading(false);
    }
  };

  const clearAiSearch = () => {
    setAiResults(null);
    setAiLabel('');
    Animated.timing(aiBannerOpacity, { toValue: 0, duration: 200, useNativeDriver: true }).start();
  };

  // Navigate to category from Home
  useEffect(() => {
    if (route?.params?.category) setActiveCategory(route.params.category);
  }, [route?.params?.category]);

  const cartQty = (id) =>
    cart?.items?.find(i => i.product._id === id)?.qty || 0;

  // If AI search is active, show AI results; otherwise normal filter
  const displayProducts = aiResults !== null ? aiResults : products;

  const filtered = displayProducts
    .filter(p => {
      const q = query.toLowerCase();
      const matchQ = !q ||
        p.name?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q);
      const matchC = activeCategory === 'All' ||
        p.category?.toLowerCase() === activeCategory.toLowerCase();
      return matchQ && matchC;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc')  return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name')       return a.name.localeCompare(b.name);
      return 0;
    });

  const renderProduct = ({ item }) => (
    <ProductCard
      item={item}
      cartQty={cartQty}
      addToCart={addToCart}
      decreaseQty={decreaseQty}
      navigation={navigation}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      {/* ── Header ── */}
      <LinearGradient colors={['#1B5E20', '#2E7D32']} style={styles.header} onLayout={e => setHeaderHeight(e.nativeEvent.layout.height)}>
        <SafeAreaView>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.headerTitle}>Explore Products</Text>
              <Text style={styles.headerSub}>{filtered.length} items found</Text>
            </View>
            <TouchableOpacity style={styles.cartBtn} onPress={() => navigation.navigate('Cart')}>
              <Icon name="shopping-cart" size={24} color="#fff" />
              {totalItems > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{totalItems}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* Search input + AI button row */}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
          <View style={{ flex: 1 }}>
          <View style={styles.searchBox}>
            <Icon name="search" size={18} color="#888" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search milk, curd, paneer, ghee..."
              placeholderTextColor="#aaa"
              value={query}
              onChangeText={v => { setQuery(v); clearAiSearch(); setShowSuggestions(true); }}
              returnKeyType="search"
              onSubmitEditing={() => { saveToHistory(query.trim()); setShowSuggestions(false); handleAiSearch(); }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => { setQuery(''); clearAiSearch(); setShowSuggestions(false); }}>
                <Icon name="close" size={18} color="#aaa" />
              </TouchableOpacity>
            )}
          </View>
          </View>

          {/* AI Search button */}
          <TouchableOpacity
            style={[styles.aiBtn, aiLoading && { opacity: 0.7 }]}
            onPress={handleAiSearch}
            disabled={aiLoading}
          >
            {aiLoading
              ? <ActivityIndicator size="small" color="#fff" />
              : <>
                  <Text style={styles.aiBtnIcon}>✨</Text>
                  <Text style={styles.aiBtnTxt}>AI</Text>
                </>
            }
          </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {/* ── Category chips ── */}
      <View style={styles.catBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catScroll}>
          {CATEGORIES.map(c => (
            <TouchableOpacity
              key={c.name}
              style={[styles.catChip, activeCategory === c.name && styles.catChipActive]}
              onPress={() => setActiveCategory(c.name)}
            >
              {c.img
                ? <Image source={c.img} style={styles.catThumb} />
                : <Text style={{ fontSize: 15 }}>🧺</Text>
              }
              <Text style={[styles.catChipText, activeCategory === c.name && styles.catChipTextActive]}>
                {c.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Sort strip ── */}
      <View style={styles.sortBar}>
        <Icon name="sort" size={14} color="#666" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sortScroll}>
          {SORT_OPTIONS.map(s => (
            <TouchableOpacity
              key={s.value}
              style={[styles.sortChip, sortBy === s.value && styles.sortChipActive]}
              onPress={() => setSortBy(s.value)}
            >
              <Text style={[styles.sortChipText, sortBy === s.value && styles.sortChipTextActive]}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Search Suggestions overlay ── */}
      {showSuggestions && suggestions.length > 0 && (
        <View style={[styles.suggestionBox, { top: headerHeight - 4 }]}>
          {suggestions.map((s, i) => (
            <TouchableOpacity
              key={i}
              style={styles.suggestionItem}
              onPress={() => { setQuery(s); setShowSuggestions(false); saveToHistory(s); handleAiSearch(); }}
            >
              <Icon name="history" size={14} color="#999" />
              <Text style={styles.suggestionText}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* ── AI Result Banner ── */}
      {aiResults !== null && (
        <Animated.View style={[styles.aiBanner, { opacity: aiBannerOpacity }]}>
          <Text style={styles.aiBannerTxt}>{aiLabel}</Text>
          <TouchableOpacity onPress={clearAiSearch}>
            <Text style={styles.aiBannerClear}>✕ Clear</Text>
          </TouchableOpacity>
        </Animated.View>
      )}

      {/* ── Product grid ── */}
      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ fontSize: 64, marginBottom: 12 }}>🔍</Text>
          <Text style={styles.emptyTitle}>No products found</Text>
          <Text style={styles.emptySub}>Try a different category or search term</Text>
          <TouchableOpacity
            style={styles.resetBtn}
            onPress={() => { setQuery(''); setActiveCategory('All'); }}
          >
            <Text style={styles.resetBtnText}>Clear Filters</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item._id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.gridRow}
          showsVerticalScrollIndicator={false}
          renderItem={renderProduct}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f5f7' },

  // Header
  header: { paddingBottom: 14 },
  headerRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, marginBottom: 10,
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 12, color: '#a5d6a7', marginTop: 2 },
  cartBtn: { position: 'relative', padding: 6 },
  cartBadge: {
    position: 'absolute', top: 0, right: 0, backgroundColor: '#ff5252',
    borderRadius: 9, minWidth: 18, height: 18, justifyContent: 'center', alignItems: 'center',
  },
  cartBadgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  searchBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    marginLeft: 16, paddingHorizontal: 12, paddingVertical: 10,
    borderRadius: 12, elevation: 2, gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: '#333', padding: 0 },
  aiBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: '#7C3AED', paddingHorizontal: 12, paddingVertical: 10,
    borderRadius: 12, marginHorizontal: 10, elevation: 3, minWidth: 54, justifyContent: 'center',
  },
  aiBtnIcon: { fontSize: 14 },
  aiBtnTxt: { color: '#fff', fontWeight: '800', fontSize: 13 },
  aiBanner: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#EDE9FE', paddingHorizontal: 16, paddingVertical: 10,
    borderLeftWidth: 4, borderLeftColor: '#7C3AED',
  },
  aiBannerTxt: { flex: 1, fontSize: 13, color: '#5B21B6', fontWeight: '600' },
  aiBannerClear: { fontSize: 12, color: '#7C3AED', fontWeight: '700', marginLeft: 10 },

  // Suggestions
  suggestionBox: {
    position: 'absolute', left: 16, right: 70, zIndex: 999, elevation: 20,
    backgroundColor: '#fff', borderRadius: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15, shadowRadius: 8, overflow: 'hidden',
  },
  suggestionItem: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 14, paddingVertical: 11,
    borderBottomWidth: 1, borderBottomColor: '#f0f0f0',
  },
  suggestionText: { fontSize: 13, color: '#333', flex: 1 },

  // Categories
  catBar: { backgroundColor: '#fff', paddingVertical: 10, elevation: 1 },
  catScroll: { paddingHorizontal: 12, gap: 8 },
  catChip: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20,
    borderWidth: 1.5, borderColor: '#e0e0e0', backgroundColor: '#fff',
  },
  catChipActive: { borderColor: '#4CAF50', backgroundColor: '#e8f5e9' },
  catThumb: { width: 22, height: 22, borderRadius: 11 },
  catChipText: { fontSize: 13, color: '#555', fontWeight: '600' },
  catChipTextActive: { color: '#2E7D32' },

  // Sort
  sortBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fafafa', paddingLeft: 12, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#eee' },
  sortScroll: { paddingHorizontal: 6, gap: 6 },
  sortChip: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e0e0e0' },
  sortChipActive: { backgroundColor: '#4CAF50', borderColor: '#4CAF50' },
  sortChipText: { fontSize: 12, color: '#666', fontWeight: '600' },
  sortChipTextActive: { color: '#fff' },

  // Grid
  grid: { padding: 12, paddingBottom: 100 },
  gridRow: { justifyContent: 'space-between', marginBottom: 12 },

  // Card
  card: {
    width: CARD_W, backgroundColor: '#fff', borderRadius: 14,
    overflow: 'hidden', elevation: 3,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 6,
  },
  discountBadge: {
    position: 'absolute', top: 8, left: 8, zIndex: 10,
    backgroundColor: '#ff5252', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6,
  },
  discountText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  imgBox: { width: '100%', height: CARD_W * 0.72, backgroundColor: '#e8f5e9' },
  img: { width: '100%', height: '100%' },
  imgPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  cardBody: { padding: 10 },
  cardCat: { fontSize: 10, color: '#4CAF50', fontWeight: '700', textTransform: 'uppercase', marginBottom: 2 },
  cardName: { fontSize: 13, fontWeight: '700', color: '#1a1a2e', lineHeight: 18, marginBottom: 2 },
  cardUnit: { fontSize: 11, color: '#aaa', marginBottom: 8 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardPrice: { fontSize: 15, fontWeight: '800', color: '#1a1a2e' },
  cardMrp: { fontSize: 11, color: '#bbb', textDecorationLine: 'line-through' },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 2,
    borderWidth: 1.5, borderColor: '#4CAF50', borderRadius: 8,
    paddingHorizontal: 8, paddingVertical: 5,
  },
  addBtnText: { fontSize: 12, fontWeight: '700', color: '#4CAF50' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#4CAF50', borderRadius: 8, overflow: 'hidden' },
  qtyBtn: { width: 26, height: 28, justifyContent: 'center', alignItems: 'center' },
  qtyBtnTxt: { color: '#fff', fontSize: 16, fontWeight: '800', lineHeight: 20 },
  qtyNum: { color: '#fff', fontSize: 13, fontWeight: '800', paddingHorizontal: 6 },

  // Empty
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 8 },
  emptySub: { fontSize: 14, color: '#999', textAlign: 'center', marginBottom: 20 },
  resetBtn: { backgroundColor: '#4CAF50', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 20 },
  resetBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});

export default Search;
