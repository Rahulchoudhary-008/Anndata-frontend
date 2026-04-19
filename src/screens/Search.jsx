import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Animated,
  StatusBar
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useCart } from '../context/CartContext';
import api from '../screens/Utils/api'

const { width, height } = Dimensions.get('window');

// Create a Cart Context
// const CartContext = React.createContext();

// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState([]);

//   const addToCart = (product) => {
//     setCartItems(prevItems => {
//       const existingItem = prevItems.find(item => item.id === product.id);
//       if (existingItem) {
//         return prevItems.map(item =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       } else {
//         return [...prevItems, { ...product, quantity: 1 }];
//       }
//     });
//   };

//   const updateCartItem = (productId, quantity) => {
//     if (quantity <= 0) {
//       setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
//     } else {
//       setCartItems(prevItems =>
//         prevItems.map(item =>
//           item.id === productId ? { ...item, quantity } : item
//         )
//       );
//     }
//   };

//   const removeFromCart = (productId) => {
//     setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
//   };

//   const getTotalCartItems = () => {
//     return cartItems.reduce((total, item) => total + item.quantity, 0);
//   };

//   const getTotalPrice = () => {
//     return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
//   };

//   const clearCart = () => {
//     setCartItems([]);
//   };

//   return (
//     <CartContext.Provider value={{
//       cartItems,
//       addToCart,
//       updateCartItem,
//       removeFromCart,
//       getTotalCartItems,
//       getTotalPrice,
//       clearCart
//     }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => {
//   const context = useContext(CartContext);
//   if (!context) {
//     throw new Error('useCart must be used within a CartProvider');
//   }
//   return context;
// };

const Search = ({ navigation, route }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const { addToCart, totalItems } = useCart();
  const scrollY = new Animated.Value(0);

  // Categories with proper alignment
  const categories = [
    { id: 'all', name: 'All', icon: 'th-large' },
    { id: 'milk', name: 'Milk', icon: 'tint' },
    { id: 'curd', name: 'Curd', icon: 'spoon' },
    { id: 'paneer', name: 'Paneer', icon: 'cube' },
    { id: 'ghee', name: 'Ghee', icon: 'fire' },
    { id: 'butter', name: 'Butter', icon: 'circle' },
    { id: 'cheese', name: 'Cheese', icon: 'th-large' },
    { id: 'cream', name: 'Cream', icon: 'cloud' }
  ];

  // Sample dairy products data
  // useEffect(() => {
  //   const sampleProducts = [
  //     {
  //       id: '1',
  //       name: 'Fresh Cow Milk',
  //       description: 'Pure farm fresh cow milk, 100% natural with no preservatives',
  //       price: 60,
  //       image: 'https://via.placeholder.com/200x200/4CAF50/white?text=Cow+Milk',
  //       category: 'milk',
  //       unit: '1 Liter Pack',
  //       rating: 4.8,
  //       reviews: 124
  //     },
  //     {
  //       id: '2',
  //       name: 'Buffalo Milk',
  //       description: 'Rich and creamy buffalo milk with high fat content',
  //       price: 70,
  //       image: 'https://via.placeholder.com/200x200/4CAF50/white?text=Buffalo+Milk',
  //       category: 'milk',
  //       unit: '1 Liter Pack',
  //       rating: 4.6,
  //       reviews: 89
  //     },
  //     {
  //       id: '3',
  //       name: 'Fresh Curd',
  //       description: 'Homemade fresh curd made from pure milk ',
  //       price: 40,
  //       image: 'https://via.placeholder.com/200x200/FF9800/white?text=Fresh+Curd',
  //       category: 'curd',
  //       unit: '500g Box',
  //       rating: 4.7,
  //       reviews: 156
  //     },
  //     {
  //       id: '4',
  //       name: 'Premium Paneer',
  //       description: 'Fresh homemade paneer with soft texture',
  //       price: 200,
  //       image: 'https://via.placeholder.com/200x200/2196F3/white?text=Premium+Paneer',
  //       category: 'paneer',
  //       unit: '250g Pack',
  //       rating: 4.9,
  //       reviews: 203
  //     },
  //     {
  //       id: '5',
  //       name: 'Desi Ghee',
  //       description: 'Pure desi ghee made from traditional methods',
  //       price: 500,
  //       image: 'https://via.placeholder.com/200x200/FFC107/white?text=Desi+Ghee',
  //       category: 'ghee',
  //       unit: '500ml Jar',
  //       rating: 4.8,
  //       reviews: 178
  //     },
  //     {
  //       id: '6',
  //       name: 'White Butter',
  //       description: 'Fresh white butter made from cream',
  //       price: 100,
  //       image: 'https://via.placeholder.com/200x200/8BC34A/white?text=White+Butter',
  //       category: 'butter',
  //       unit: '200g Pack',
  //       rating: 4.5,
  //       reviews: 92
  //     },
  //     {
  //       id: '7',
  //       name: 'Mozzarella Cheese',
  //       description: 'Fresh mozzarella cheese for pizzas and pasta',
  //       price: 180,
  //       image: 'https://via.placeholder.com/200x200/E91E63/white?text=Mozzarella',
  //       category: 'cheese',
  //       unit: '200g Block',
  //       rating: 4.4,
  //       reviews: 67
  //     },
  //     {
  //       id: '8',
  //       name: 'Fresh Cream',
  //       description: 'Pure fresh cream for cooking and desserts',
  //       price: 80,
  //       image: 'https://via.placeholder.com/200x200/9C27B0/white?text=Fresh+Cream',
  //       category: 'cream',
  //       unit: '200ml Pack',
  //       rating: 4.3,
  //       reviews: 45
  //     },
  //     {
  //       id: '9',
  //       name: 'Low Fat Milk',
  //       description: 'Low fat milk for health conscious people',
  //       price: 55,
  //       image: 'https://via.placeholder.com/200x200/4CAF50/white?text=Low+Fat+Milk',
  //       category: 'milk',
  //       unit: '1 Liter Pack',
  //       rating: 4.2,
  //       reviews: 78
  //     },
  //     {
  //       id: '10',
  //       name: 'Sweet Lassi',
  //       description: 'Traditional sweet lassi ready to drink',
  //       price: 35,
  //       image: 'https://via.placeholder.com/200x200/FF9800/white?text=Sweet+Lassi',
  //       category: 'curd',
  //       unit: '250ml Bottle',
  //       rating: 4.6,
  //       reviews: 134
  //     }
  //   ];

  //   setProducts(sampleProducts);
  //   setFilteredProducts(sampleProducts);
  // }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products')
        setProducts(res.data)
        setFilteredProducts(res.data)
      } catch (err) {
        console.log('Product fetch error:', err?.response?.data)
      }
    }

    fetchProducts()
  }, [])

  // Filter products based on search and category
  useEffect(() => {
    let filtered = products;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (activeCategory !== 'All') {
      filtered = filtered.filter(product => product.category.toLowerCase() === activeCategory.toLowerCase());
    }

    // Sort products
    filtered = sortProducts(filtered, sortBy);

    setFilteredProducts(filtered);
  }, [searchQuery, activeCategory, sortBy, products]);

  const sortProducts = (products, sortType) => {
    switch (sortType) {
      case 'price-low':
        return [...products].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...products].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...products].sort((a, b) => b.rating - a.rating);
      case 'name':
      default:
        return [...products].sort((a, b) => a.name.localeCompare(b.name));
    }
  };

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0.9],
    extrapolate: 'clamp',
  });

  const renderCategoryItem = (item) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.categoryItem,
        activeCategory === item.name && styles.categoryItemActive
      ]}
      onPress={() => setActiveCategory(item.name)}
    >
      <View style={[
        styles.categoryIcon,
        activeCategory === item.name && styles.categoryIconActive
      ]}>
        <Icon
          name={item.icon}
          size={16}
          color={activeCategory === item.name ? '#fff' : '#4CAF50'}
        />
      </View>
      <Text style={[
        styles.categoryText,
        activeCategory === item.name && styles.categoryTextActive
      ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderProductItem = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      activeOpacity={0.9}
    >
      <View style={styles.productImageContainer}>
        <Image
  source={{
    uri: item.image
      ? `http://10.0.2.2:8000${item.image}`
      : 'https://via.placeholder.com/150'
  }}
  style={styles.productImage}
/>
        <View style={styles.ratingBadge}>
          <Icon name="star" size={10} color="#fff" />
          <Text style={styles.ratingBadgeText}>{item.rating}</Text>
        </View>
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.productDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.productUnit}>{item.unit}</Text>

        <View style={styles.productFooter}>
          <View style={styles.priceContainer}>
            <Text style={styles.productPrice}>₹{item.price}</Text>
            <Text style={styles.reviewsText}>{item.reviews} reviews</Text>
          </View>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => addToCart(item._id, 1)}
          >
            <Icon name="plus" size={14} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderSortOption = (label, value) => (
    <TouchableOpacity
      style={[
        styles.sortOption,
        sortBy === value && styles.sortOptionActive
      ]}
      onPress={() => setSortBy(value)}
    >
      <Text style={[
        styles.sortOptionText,
        sortBy === value && styles.sortOptionTextActive
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#4CAF50" barStyle="light-content" />

      {/* Fixed Header */}
      <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>Browse Products</Text>
            <Text style={styles.headerSubtitle}>Find your favorite dairy items</Text>
          </View>
          <TouchableOpacity
            style={styles.cartIcon}
            onPress={() => navigation.navigate('Cart')}
          >
            <Icon name="shopping-cart" size={20} color="#fff" />
            {totalItems > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{totalItems}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={16} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search milk, curd, paneer, ghee..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            clearButtonMode="while-editing"
          />
          {searchQuery ? (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
            >
              <Icon name="times-circle" size={16} color="#666" />
            </TouchableOpacity>
          ) : null}
        </View>
      </Animated.View>

      {/* Main Scroll Content */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Sort Options */}
        <View style={styles.sortSection}>
          <Text style={styles.sectionTitle}>Sort By</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.sortScrollContent}
          >
            {renderSortOption('Name', 'name')}
            {renderSortOption('Price: Low to High', 'price-low')}
            {renderSortOption('Price: High to Low', 'price-high')}
            {renderSortOption('Rating', 'rating')}
          </ScrollView>
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map(renderCategoryItem)}
          </ScrollView>
        </View>

        {/* Results Count */}
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsText}>
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
            {activeCategory !== 'All' && ` in ${activeCategory}`}
            {searchQuery && ` for "${searchQuery}"`}
          </Text>
        </View>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <View style={styles.productsGrid}>
            {filteredProducts.map((item, index) => (
              <View key={item._id} style={[
                styles.productCardWrapper,
                index % 2 === 0 ? styles.productCardLeft : styles.productCardRight
              ]}>
                {renderProductItem({ item, index })}
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Icon name="search" size={60} color="#ccc" />
            <Text style={styles.emptyStateTitle}>No products found</Text>
            <Text style={styles.emptyStateText}>
              Try adjusting your search or filter criteria
            </Text>

            <TouchableOpacity
              style={styles.resetButton}
              onPress={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
            >
              <Text style={styles.resetButtonText}>Reset Filters</Text>
            </TouchableOpacity>
          </View>
        )}
      </Animated.ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#4CAF50',
    paddingTop: 8,
    paddingHorizontal: 16,
    paddingBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  cartIcon: {
    position: 'relative',
    padding: 8,
    marginTop: 4,
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#ff4444',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333',
  },
  clearButton: {
    padding: 4,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  sortSection: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    marginTop: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  sortScrollContent: {
    paddingHorizontal: 12,
    gap: 8,
  },
  sortOption: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginHorizontal: 4,
  },
  sortOptionActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  sortOptionText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666',
  },
  sortOptionTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  categoriesSection: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    marginTop: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  categoriesScroll: {
    paddingHorizontal: 12,
  },
  categoryItem: {
    alignItems: 'center',
    marginHorizontal: 8,
    paddingVertical: 8,
    minWidth: 70,
  },
  categoryItemActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#4CAF50',
  },
  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  categoryIconActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
    textAlign: 'center',
  },
  categoryTextActive: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  resultsContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginTop: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  resultsText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
    justifyContent: 'space-between',
  },
  productCardWrapper: {
    width: '48%',
    marginBottom: 12,
  },
 productCard: {
  backgroundColor: '#fff',
  borderRadius: 16,
  padding: 12,
  elevation: 4,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
  width: (width - 40) / 2,
  marginBottom: 12,
},
  productImageContainer: {
    position: 'relative',
    marginBottom: 12,
    alignItems: 'center',
  },
  productImage: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    resizeMode: 'contain',
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
    lineHeight: 20,
  },
  productDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    lineHeight: 16,
  },
  productUnit: {
    fontSize: 11,
    color: '#888',
    marginBottom: 8,
    fontWeight: '500',
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  reviewsText: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
     flexWrap: 'wrap', 
  },
  addButton: {
    backgroundColor: '#4CAF50',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    marginTop: 40,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  resetButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default Search;