import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, Image, ScrollView,
  TouchableOpacity, ActivityIndicator, Dimensions, Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { getProductById } from './Utils/product';
import { getImageUrl } from './Utils/imageUrl';
import { getCategoryImg } from './Utils/dairyImages';
import { useCart } from '../context/CartContext';

const { width } = Dimensions.get('window');

const ProductDetail = ({ route, navigation }) => {
  const { productId, product: passedProduct } = route.params || {};
  const { addToCart, decreaseQty, cart } = useCart();
  const [product, setProduct] = useState(passedProduct || null);
  const [loading, setLoading] = useState(!passedProduct);
  const [imgErr, setImgErr] = useState(false);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!passedProduct && productId) {
      getProductById(productId)
        .then(setProduct)
        .catch(() => Alert.alert('Error', 'Could not load product'))
        .finally(() => setLoading(false));
    }
  }, [productId]);

  const cartItem = cart?.items?.find(i => i.product._id === product?._id);
  const qty = cartItem?.qty || 0;

  const discount = product?.mrp && product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

  const handleAdd = async () => {
    setAdding(true);
    try {
      await addToCart(product._id);
    } catch {
      navigation.navigate('Login');
    } finally {
      setAdding(false);
    }
  };

  const handleRemove = async () => {
    try { await decreaseQty(product._id); } catch {}
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: '#999' }}>Product not found</Text>
      </View>
    );
  }

  const imgUri = product.image ? getImageUrl(product.image) : null;
  const fallback = getCategoryImg(product.category);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: '#fff' }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Icon name="arrow-back" size={22} color="#1a1a2e" />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>{product.name}</Text>
          <TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'Cart' })} style={styles.cartBtn}>
            <Icon name="shopping-cart" size={22} color="#1a1a2e" />
            {qty > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeTxt}>{qty}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Product Image */}
        <View style={styles.imgContainer}>
          {imgUri && !imgErr
            ? <Image source={{ uri: imgUri }} style={styles.productImg} resizeMode="cover" onError={() => setImgErr(true)} />
            : <Image source={fallback} style={styles.productImg} resizeMode="cover" />
          }
          {discount > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountTxt}>{discount}% OFF</Text>
            </View>
          )}
        </View>

        {/* Details */}
        <View style={styles.detailCard}>
          {/* Category pill */}
          <View style={styles.catPill}>
            <Text style={styles.catPillTxt}>{product.category}</Text>
          </View>

          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.unitTxt}>{product.unit}</Text>

          {/* Price row */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{product.price}</Text>
            {product.mrp > product.price && (
              <>
                <Text style={styles.mrp}>₹{product.mrp}</Text>
                <View style={styles.saveBadge}>
                  <Text style={styles.saveTxt}>Save ₹{product.mrp - product.price}</Text>
                </View>
              </>
            )}
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Quick info */}
          <View style={styles.infoRow}>
            {[
              { icon: 'eco',            label: 'Natural',      sub: 'No preservatives' },
              { icon: 'local-shipping', label: 'Fast Delivery', sub: 'Same day' },
              { icon: 'verified',       label: 'Quality',      sub: 'Farm fresh' },
            ].map((info, i) => (
              <View key={i} style={styles.infoItem}>
                <View style={styles.infoIcon}>
                  <Icon name={info.icon} size={18} color="#4CAF50" />
                </View>
                <Text style={styles.infoLabel}>{info.label}</Text>
                <Text style={styles.infoSub}>{info.sub}</Text>
              </View>
            ))}
          </View>

          <View style={styles.divider} />

          {/* Description */}
          {product.description ? (
            <>
              <Text style={styles.sectionTitle}>About this product</Text>
              <Text style={styles.description}>{product.description}</Text>
              <View style={styles.divider} />
            </>
          ) : null}

          {/* Availability */}
          <View style={styles.availRow}>
            <Icon
              name={product.isAvailable ? 'check-circle' : 'cancel'}
              size={16}
              color={product.isAvailable ? '#4CAF50' : '#f44336'}
            />
            <Text style={[styles.availTxt, { color: product.isAvailable ? '#4CAF50' : '#f44336' }]}>
              {product.isAvailable ? 'In Stock' : 'Out of Stock'}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <SafeAreaView edges={['bottom']} style={styles.bottomBar}>
        {product.isAvailable ? (
          qty === 0 ? (
            <TouchableOpacity style={styles.addCartBtn} onPress={handleAdd} disabled={adding}>
              <LinearGradient colors={['#1B5E20', '#4CAF50']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.addCartGrad}>
                {adding
                  ? <ActivityIndicator color="#fff" size="small" />
                  : <>
                      <Icon name="add-shopping-cart" size={20} color="#fff" />
                      <Text style={styles.addCartTxt}>Add to Cart</Text>
                    </>
                }
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <View style={styles.qtyBar}>
              <View style={styles.qtyInfo}>
                <Text style={styles.qtyInfoTxt}>In your cart</Text>
                <Text style={styles.qtyInfoPrice}>₹{(product.price * qty).toFixed(0)}</Text>
              </View>
              <View style={styles.qtyControl}>
                <TouchableOpacity style={styles.qtyBtn} onPress={handleRemove}>
                  <Text style={styles.qtyBtnTxt}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qtyNum}>{qty}</Text>
                <TouchableOpacity style={styles.qtyBtn} onPress={handleAdd}>
                  <Text style={styles.qtyBtnTxt}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          )
        ) : (
          <View style={[styles.addCartBtn, { opacity: 0.5 }]}>
            <View style={[styles.addCartGrad, { backgroundColor: '#aaa', borderRadius: 14, alignItems: 'center', justifyContent: 'center' }]}>
              <Text style={styles.addCartTxt}>Out of Stock</Text>
            </View>
          </View>
        )}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#f0f0f0',
  },
  backBtn: { padding: 4, marginRight: 8 },
  headerTitle: { flex: 1, fontSize: 16, fontWeight: '700', color: '#1a1a2e' },
  cartBtn: { padding: 4, position: 'relative' },
  cartBadge: {
    position: 'absolute', top: 0, right: 0,
    backgroundColor: '#ff5252', borderRadius: 8,
    minWidth: 16, height: 16, justifyContent: 'center', alignItems: 'center',
  },
  cartBadgeTxt: { color: '#fff', fontSize: 9, fontWeight: '800' },

  imgContainer: { width, height: width * 0.85, backgroundColor: '#f8f8f8', position: 'relative' },
  productImg: { width: '100%', height: '100%' },
  discountBadge: {
    position: 'absolute', top: 16, left: 16,
    backgroundColor: '#ff5252', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8,
  },
  discountTxt: { color: '#fff', fontSize: 13, fontWeight: '800' },

  detailCard: { padding: 20 },
  catPill: {
    alignSelf: 'flex-start', backgroundColor: '#e8f5e9',
    paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, marginBottom: 10,
  },
  catPillTxt: { color: '#2E7D32', fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
  productName: { fontSize: 22, fontWeight: '800', color: '#1a1a2e', lineHeight: 30, marginBottom: 4 },
  unitTxt: { fontSize: 14, color: '#aaa', marginBottom: 14 },

  priceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  price: { fontSize: 28, fontWeight: '900', color: '#1a1a2e', marginRight: 10 },
  mrp: { fontSize: 16, color: '#ccc', textDecorationLine: 'line-through', marginRight: 10 },
  saveBadge: { backgroundColor: '#e8f5e9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  saveTxt: { color: '#2E7D32', fontSize: 12, fontWeight: '700' },

  divider: { height: 1, backgroundColor: '#f0f0f0', marginVertical: 16 },

  infoRow: { flexDirection: 'row', justifyContent: 'space-around' },
  infoItem: { alignItems: 'center', flex: 1 },
  infoIcon: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: '#e8f5e9', justifyContent: 'center', alignItems: 'center', marginBottom: 6,
  },
  infoLabel: { fontSize: 12, fontWeight: '700', color: '#333', marginBottom: 2 },
  infoSub: { fontSize: 10, color: '#999', textAlign: 'center' },

  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a2e', marginBottom: 8 },
  description: { fontSize: 14, color: '#666', lineHeight: 22 },

  availRow: { flexDirection: 'row', alignItems: 'center' },
  availTxt: { fontSize: 14, fontWeight: '600', marginLeft: 6 },

  bottomBar: { backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  addCartBtn: { borderRadius: 14, overflow: 'hidden', marginBottom: 4 },
  addCartGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, gap: 10 },
  addCartTxt: { color: '#fff', fontSize: 16, fontWeight: '800', marginLeft: 8 },

  qtyBar: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8f8f8', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 10, marginBottom: 4,
  },
  qtyInfo: {},
  qtyInfoTxt: { fontSize: 11, color: '#999', fontWeight: '600' },
  qtyInfoPrice: { fontSize: 18, fontWeight: '800', color: '#1a1a2e' },
  qtyControl: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#4CAF50', borderRadius: 10, overflow: 'hidden' },
  qtyBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  qtyBtnTxt: { color: '#fff', fontSize: 20, fontWeight: '800' },
  qtyNum: { color: '#fff', fontSize: 16, fontWeight: '800', paddingHorizontal: 12 },
});

export default ProductDetail;
