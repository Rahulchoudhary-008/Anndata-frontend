import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions
} from 'react-native';

Text.defaultProps = Text.defaultProps || {}
Text.defaultProps.allowFontScaling = false

import { Alert } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { getProducts } from './Utils/product'
import { useCart } from '../context/CartContext'

const { width } = Dimensions.get('window');


const Home = ({ navigation }) => {

  // ✅ cart context
  const { totalItems, addToCart } = useCart()

  // ✅ dynamic greeting
  const getGreeting = () => {
    const hour = new Date().getHours()

    if (hour >= 0 && hour < 12) return 'Good Morning'
    else if (hour >= 12 && hour < 17) return 'Good Afternoon'
    else return 'Good Evening'
  }

  const [products, setProducts] = useState([])

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const res = await getProducts()
      setProducts(res)
    } catch (err) {
      console.log("LOAD PRODUCTS ERROR:", err)
      Alert.alert('Error', 'Failed to load products')
    }
  }

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId)
      Alert.alert('Success', 'Item added to cart')
    } catch (err) {
      if (err?.response?.status === 401) {
        Alert.alert(
          'Login Required',
          'Please login to add items to cart',
          [
            { text: 'Cancel' },
            { text: 'Login', onPress: () => navigation.navigate('Login') }
          ]
        )
        return
      }

      const message =
        err?.response?.data?.message ||
        err?.message ||
        'Something went wrong'

      Alert.alert('Error', message)
    }
  }

  const categories = [
    {
      id: '1',
      name: 'Milk',
      icon: 'tint',
      color: '#4CAF50',
      count: '12 Products'
    },
    {
      id: '2',
      name: 'Curd & Lassi',
      icon: 'spoon',
      color: '#FF9800',
      count: '8 Products'
    },
    {
      id: '3',
      name: 'Paneer',
      icon: 'cube',
      color: '#2196F3',
      count: '6 Products'
    },
    {
      id: '4',
      name: 'Ghee',
      icon: 'fire',
      color: '#FFC107',
      count: '4 Products'
    },
    {
      id: '5',
      name: 'Butter',
      icon: 'circle',
      color: '#8BC34A',
      count: '5 Products'
    },
    {
      id: '6',
      name: 'Cheese',
      icon: 'th-large',
      color: '#E91E63',
      count: '7 Products'
    }
  ];

  const banners = [
    {
      id: '1',
      title: 'Fresh Daily Delivery',
      subtitle: 'Get fresh milk delivered to your doorstep every morning',
      image: 'https://via.placeholder.com/300x120/4CAF50/white?text=Daily+Delivery',
      color: '#4CAF50'
    },
    {
      id: '2',
      title: 'Organic Products',
      subtitle: '100% natural and organic dairy products',
      image: 'https://via.placeholder.com/300x120/FF9800/white?text=Organic',
      color: '#FF9800'
    }
  ];

  const renderCategoryItem = (item) => (
    <TouchableOpacity
      key={item.id}
      style={styles.categoryItem}
      onPress={() => navigation.navigate('Search', { category: item.name })}
    >
      <View style={[styles.categoryIcon, { backgroundColor: item.color }]}>
        <Icon name={item.icon} size={24} color="#fff" />
      </View>
      <Text style={styles.categoryName}>{item.name}</Text>
      <Text style={styles.categoryCount}>{item.count}</Text>
    </TouchableOpacity>
  );

  const renderProductCard = (item) => (
    <View key={item._id} style={styles.productCard}>
     <Image
  source={{
    uri: item.image
      ? `http://10.0.2.2:8000${item.image}`
      : 'https://via.placeholder.com/150'
  }}
  style={styles.productImage}
/>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productDescription}>{item.description}</Text>

        <View style={styles.productFooter}>
          <Text style={styles.productPrice}>₹{item.price}</Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => handleAddToCart(item._id)}
          >
            <Icon name="plus" size={12} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )

  const renderBanner = (banner) => (
    <TouchableOpacity key={banner.id} style={[styles.banner, { backgroundColor: banner.color }]}>
      <View style={styles.bannerContent}>
        <Text style={styles.bannerTitle}>{banner.title}</Text>
        <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>
        <TouchableOpacity style={styles.bannerButton}>
          <TouchableOpacity onPress={() => navigation.navigate('Search')}>
            <Text style={styles.bannerButtonText}>Shop Now</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </View>
      <Image source={{ uri: banner.image }} style={styles.bannerImage} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#4CAF50" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>Anndata</Text>
          <Text style={styles.headerSubtitle}>Fresh from farm to home</Text>
        </View>
        <TouchableOpacity
          style={styles.cartIcon}
          onPress={() => navigation.navigate('Cart')}
        >
          <Icon name="shopping-cart" size={20} color="#333" />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{totalItems}</Text>
          </View>
        </TouchableOpacity>
      </View>



      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle} allowFontScaling={false}>
            {getGreeting()} 👋
          </Text>
          <Text style={styles.welcomeText}>What would you like to order today?</Text>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Icon name="truck" size={20} color="#4CAF50" />
            <Text style={styles.statNumber}>30 min</Text>
            <Text style={styles.statLabel}>Delivery</Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="star" size={20} color="#FFC107" />
            <Text style={styles.statNumber}>4.8</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="users" size={20} color="#2196F3" />
            <Text style={styles.statNumber}>5K+</Text>
            <Text style={styles.statLabel}>Customers</Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="check-circle" size={20} color="#FF9800" />
            <Text style={styles.statNumber}>100%</Text>
            <Text style={styles.statLabel}>Pure</Text>
          </View>
        </View>

        {/* Search Bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('Search')}
        >
          <Icon name="search" size={16} color="#666" />
          <Text style={styles.searchPlaceholder}>Search dairy products...</Text>
        </TouchableOpacity>

        {/* Categories Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Search')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.categoriesGrid}>
            {categories.map(renderCategoryItem)}
          </View>
        </View>

        {/* Promotional Banners */}
        <View style={styles.bannersContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.bannersContainerscroll}
          >
            {banners.map(renderBanner)}
          </ScrollView>
        </View>

        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Products</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Search')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.productsScroll}
          >
            {products.map(renderProductCard)}
          </ScrollView>
        </View>

        {/* Daily Offers */}
        <View style={styles.offersSection}>
          <View style={styles.offerHeader}>
            <Icon name="tag" size={20} color="#E91E63" />
            <Text style={styles.offerTitle}>Today's Special Offers</Text>
          </View>
          <View style={styles.offerCard}>
            <View style={styles.offerContent}>
              <Text style={styles.offerText}>Get 20% off on your first order</Text>
              <Text style={styles.offerCode}>Use code: WELCOME20</Text>
            </View>
            <View style={styles.offerIcon}>
              <Icon name="gift" size={30} color="#E91E63" />
            </View>
          </View>
        </View>

        {/* Why Choose Us */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose Anndata?</Text>
          <View style={styles.featuresGrid}>
            <View style={styles.featureItem}>
              <Icon name="leaf" size={24} color="#4CAF50" />
              <Text style={styles.featureTitle}>100% Natural</Text>
              <Text style={styles.featureDesc}>No preservatives added</Text>
            </View>
            <View style={styles.featureItem}>
              <Icon name="clock-o" size={24} color="#2196F3" />
              <Text style={styles.featureTitle}>Morning Delivery</Text>
              <Text style={styles.featureDesc}>Fresh every morning</Text>
            </View>
            <View style={styles.featureItem}>
              <Icon name="shield" size={24} color="#FF9800" />
              <Text style={styles.featureTitle}>Quality Checked</Text>
              <Text style={styles.featureDesc}>Stringent quality checks</Text>
            </View>
            <View style={styles.featureItem}>
              <Icon name="rupee" size={24} color="#8BC34A" />
              <Text style={styles.featureTitle}>Best Price</Text>
              <Text style={styles.featureDesc}>Competitive pricing</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4CAF50',
    flexShrink: 1,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  cartIcon: {
    position: 'relative',
    padding: 8,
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
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  welcomeSection: {
    padding: 16,
    backgroundColor: '#fff',
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    marginTop: 1,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchPlaceholder: {
    marginLeft: 12,
    fontSize: 16,
    color: '#666',
    flex: 1,
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 8,
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flexShrink: 1,
  },
  seeAllText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 20,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  bannersContainer: {
    paddingVertical: 16,
    backgroundColor: '#fff',
    marginTop: 8,
  },
  bannersContainerscroll: {
    paddingHorizontal: 12,
    gap: 8,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 16,
    marginRight: 16,
    width: width * 0.85,
    minHeight: 120,
  },
  bannerContent: {
    flex: 1,
    paddingRight: 10,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 12,
  },
  bannerButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  bannerImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    resizeMode: 'contain',
  },
  productsScroll: {
    paddingBottom: 8,
  },
  productCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    width: 150,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  productImage: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  productDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  offersSection: {
    backgroundColor: '#fff',
    marginTop: 8,
    padding: 16,
  },
  offerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  offerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  offerCard: {
    backgroundColor: '#FFF9F9',
    borderColor: '#E91E63',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  offerContent: {
    flex: 1,
  },
  offerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  offerCode: {
    fontSize: 14,
    color: '#E91E63',
    fontWeight: '500',
  },
  offerIcon: {
    marginLeft: 12,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  featureItem: {
    width: '48%',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
    textAlign: 'center',
  },
  featureDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
});

export default Home;