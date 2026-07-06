import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Alert,
  ActivityIndicator,
  Modal,
  ScrollView,
} from 'react-native'
import Icon from 'react-native-vector-icons/FontAwesome'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import { useCart } from '../context/CartContext'
import { getImageUrl } from './Utils/imageUrl'
import { getCategoryImg } from './Utils/dairyImages'
import { getOrderCharges, getAvailableCoupons } from './Utils/product'

const CartItem = ({ item, increaseQty, decreaseQty, removeFromCart }) => {
  const [imgErr, setImgErr] = useState(false)
  const imgUri = item.product.image ? getImageUrl(item.product.image) : null
  return (
    <View style={styles.cartItem}>
      {imgUri && !imgErr
        ? <Image source={{ uri: imgUri }} style={styles.cartItemImage} onError={() => setImgErr(true)} />
        : <Image source={getCategoryImg(item.product.category)} style={styles.cartItemImage} resizeMode="cover" />
      }
      <View style={styles.cartItemInfo}>
        <Text style={styles.cartItemName}>{item.product.name}</Text>
        <Text style={styles.cartItemPrice}>₹{item.product.price} / {item.product.unit || 'unit'}</Text>
        <View style={styles.qtyContainer}>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => decreaseQty(item.product._id)}>
            <Text style={styles.qtyBtnText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{item.qty}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => increaseQty(item.product._id)}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.itemRight}>
        <Text style={styles.itemTotal}>₹{(item.product.price * item.qty).toFixed(2)}</Text>
        <TouchableOpacity style={styles.removeBtn} onPress={() => removeFromCart(item.product._id)}>
          <Icon name="trash" size={18} color="#ff4444" />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const Cart = ({ navigation }) => {
  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart, applyCoupon, removeCoupon, totalPrice } = useCart()
  const [coupon, setCoupon] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)
  const [showCouponModal, setShowCouponModal] = useState(false)
  const [availableCoupons, setAvailableCoupons] = useState([])
  const [couponsLoading, setCouponsLoading] = useState(false)

  const discount = cart?.discount || 0
  const appliedCoupon = cart?.couponCode || null
  const [deliveryCharge, setDeliveryCharge] = useState(40)
  const [gstPercent, setGstPercent] = useState(5)

  useEffect(() => {
    getOrderCharges()
      .then(data => {
        setDeliveryCharge(data.deliveryCharge ?? 40)
        setGstPercent(data.gstPercent ?? 5)
      })
      .catch(() => {})
  }, [])

  const handleApplyCoupon = async () => {
    if (!coupon.trim()) return
    setCouponLoading(true)
    try {
      await applyCoupon(coupon.trim().toUpperCase())
      setCoupon('')
    } catch (err) {
      const msg = err?.response?.data?.message || 'Invalid or expired coupon'
      Alert.alert('Coupon Error', msg)
    } finally {
      setCouponLoading(false)
    }
  }

  const handleRemoveCoupon = async () => {
    try {
      await removeCoupon()
    } catch {}
    setCoupon('')
  }

  const openCouponModal = async () => {
    setShowCouponModal(true)
    if (availableCoupons.length > 0) return
    setCouponsLoading(true)
    try {
      const data = await getAvailableCoupons()
      setAvailableCoupons(data)
    } catch {
      Alert.alert('Error', 'Could not load coupons')
    } finally {
      setCouponsLoading(false)
    }
  }

  const handleSelectCoupon = async (code) => {
    setShowCouponModal(false)
    setCouponLoading(true)
    try {
      await applyCoupon(code)
    } catch (err) {
      const msg = err?.response?.data?.message || 'Could not apply coupon'
      Alert.alert('Coupon Error', msg)
    } finally {
      setCouponLoading(false)
    }
  }

  const gstAmount = (totalPrice * gstPercent) / 100
  const finalAmount = totalPrice + gstAmount + deliveryCharge - discount

  if (!cart?.items || cart.items.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Cart</Text>
        </View>
        <View style={styles.emptyCart}>
          <Icon name="shopping-cart" size={80} color="#ccc" />
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <TouchableOpacity
            style={styles.shopBtn}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.shopBtnText}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={cart.items}
        keyExtractor={(item) => item.product._id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            increaseQty={increaseQty}
            decreaseQty={decreaseQty}
            removeFromCart={removeFromCart}
          />
        )}
        ListFooterComponent={
          <>
            <View style={styles.couponContainer}>
              <Text style={styles.sectionTitle}>Apply Coupon</Text>
              {appliedCoupon ? (
                <View style={styles.appliedCouponRow}>
                  <Icon2 name="local-offer" size={16} color="#4CAF50" style={{ marginRight: 6 }} />
                  <Text style={styles.appliedCouponText}>{appliedCoupon} applied: -₹{discount.toFixed(2)}</Text>
                  <TouchableOpacity onPress={handleRemoveCoupon}>
                    <Text style={styles.removeCouponText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <>
                  <View style={styles.couponRow}>
                    <TextInput
                      placeholder="Enter Coupon Code"
                      placeholderTextColor="#999"
                      value={coupon}
                      onChangeText={setCoupon}
                      style={styles.couponInput}
                      autoCapitalize="characters"
                    />
                    <TouchableOpacity style={styles.applyBtn} onPress={handleApplyCoupon} disabled={couponLoading}>
                      {couponLoading
                        ? <ActivityIndicator size="small" color="#fff" />
                        : <Text style={styles.applyBtnText}>Apply</Text>
                      }
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity style={styles.browseCouponBtn} onPress={openCouponModal}>
                    <Icon2 name="local-offer" size={15} color="#4CAF50" />
                    <Text style={styles.browseCouponText}>View Available Coupons</Text>
                    <Icon2 name="chevron-right" size={18} color="#4CAF50" />
                  </TouchableOpacity>
                </>
              )}
            </View>

            <View style={styles.billContainer}>
              <Text style={styles.sectionTitle}>Bill Summary</Text>
              <View style={styles.billRow}>
                <Text style={styles.billLabel}>Subtotal</Text>
                <Text style={styles.billValue}>₹{totalPrice.toFixed(2)}</Text>
              </View>
              <View style={styles.billRow}>
                <Text style={styles.billLabel}>Delivery Charges</Text>
                <Text style={styles.billValue}>₹{deliveryCharge}</Text>
              </View>
              <View style={styles.billRow}>
                <Text style={styles.billLabel}>GST ({gstPercent}%)</Text>
                <Text style={styles.billValue}>₹{gstAmount.toFixed(2)}</Text>
              </View>
              {discount > 0 && (
                <View style={styles.billRow}>
                  <Text style={[styles.billLabel, { color: '#4CAF50' }]}>Coupon Discount</Text>
                  <Text style={[styles.billValue, { color: '#4CAF50' }]}>-₹{discount.toFixed(2)}</Text>
                </View>
              )}
              <View style={styles.divider} />
              <View style={styles.billRow}>
                <Text style={styles.totalLabel}>Total Payable</Text>
                <Text style={styles.totalAmount}>₹{finalAmount.toFixed(2)}</Text>
              </View>
              <TouchableOpacity
                style={styles.checkoutBtn}
                onPress={() => navigation.navigate('Checkout')}
              >
                <Text style={styles.checkoutBtnText}>Proceed to Checkout</Text>
                <Icon name="arrow-right" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </>
        }
      />

      {/* Coupon Picker Modal */}
      <Modal visible={showCouponModal} animationType="slide" transparent onRequestClose={() => setShowCouponModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Available Coupons</Text>
              <TouchableOpacity onPress={() => setShowCouponModal(false)}>
                <Icon2 name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            {couponsLoading ? (
              <ActivityIndicator size="large" color="#4CAF50" style={{ marginVertical: 40 }} />
            ) : availableCoupons.length === 0 ? (
              <View style={styles.noCoupons}>
                <Icon2 name="local-offer" size={48} color="#ddd" />
                <Text style={styles.noCouponsText}>No coupons available</Text>
              </View>
            ) : (
              <ScrollView showsVerticalScrollIndicator={false}>
                {availableCoupons.map((c) => {
                  const discountLabel = c.type === 'percent'
                    ? `${c.value}% OFF${c.maxDiscount > 0 ? ` (upto ₹${c.maxDiscount})` : ''}`
                    : `Flat ₹${c.value} OFF`
                  const expiry = c.expiresAt ? new Date(c.expiresAt).toLocaleDateString('en-IN') : null
                  return (
                    <View key={c._id} style={styles.couponCard}>
                      <View style={styles.couponCardLeft}>
                        <View style={styles.couponCodeTag}>
                          <Text style={styles.couponCodeTagText}>{c.code}</Text>
                        </View>
                        <Text style={styles.couponDiscount}>{discountLabel}</Text>
                        {c.description ? <Text style={styles.couponDesc}>{c.description}</Text> : null}
                        <View style={styles.couponMeta}>
                          {c.minOrderAmt > 0 && <Text style={styles.couponMetaText}>Min order: ₹{c.minOrderAmt}</Text>}
                          {expiry && <Text style={styles.couponMetaText}>Expires: {expiry}</Text>}
                        </View>
                      </View>
                      <TouchableOpacity style={styles.couponApplyBtn} onPress={() => handleSelectCoupon(c.code)}>
                        <Text style={styles.couponApplyBtnText}>Apply</Text>
                      </TouchableOpacity>
                    </View>
                  )
                })}
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    elevation: 2,
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  clearText: { color: '#ff4444', fontSize: 14, fontWeight: '500' },
  listContent: { padding: 16 },
  emptyCart: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyText: { fontSize: 18, color: '#666', marginTop: 16, marginBottom: 20 },
  shopBtn: { backgroundColor: '#4CAF50', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  shopBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cartItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  cartItemImage: { width: 70, height: 70, borderRadius: 10, marginRight: 12 },
  cartItemInfo: { flex: 1 },
  cartItemName: { fontSize: 15, fontWeight: '600', color: '#333', marginBottom: 4 },
  cartItemPrice: { fontSize: 13, color: '#4CAF50', fontWeight: '500', marginBottom: 6 },
  qtyContainer: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: {
    backgroundColor: '#4CAF50',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold', lineHeight: 20 },
  qtyValue: { marginHorizontal: 12, fontSize: 15, fontWeight: 'bold', minWidth: 20, textAlign: 'center' },
  itemRight: { alignItems: 'flex-end', justifyContent: 'space-between', height: 60 },
  itemTotal: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  removeBtn: { padding: 4 },
  couponContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  couponRow: { flexDirection: 'row' },
  couponInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: '#333',
  },
  applyBtn: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
    marginLeft: 8,
  },
  applyBtnText: { color: '#fff', fontWeight: 'bold' },
  discountText: { color: '#4CAF50', fontWeight: '600', marginTop: 8 },
  appliedCouponRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  appliedCouponText: { color: '#4CAF50', fontWeight: '600', flex: 1 },
  removeCouponText: { color: '#ff4444', fontWeight: '600', fontSize: 13, marginLeft: 8 },
  billContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    elevation: 2,
  },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  billLabel: { fontSize: 14, color: '#666' },
  billValue: { fontSize: 14, color: '#333', fontWeight: '500' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 10 },
  totalLabel: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  totalAmount: { fontSize: 18, fontWeight: 'bold', color: '#4CAF50' },
  checkoutBtn: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 14,
    gap: 8,
  },
  checkoutBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

  browseCouponBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    gap: 6,
  },
  browseCouponText: { flex: 1, color: '#4CAF50', fontWeight: '600', fontSize: 13 },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: { fontSize: 17, fontWeight: '700', color: '#222' },
  noCoupons: { alignItems: 'center', paddingVertical: 40 },
  noCouponsText: { color: '#aaa', fontSize: 15, marginTop: 10 },

  couponCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderStyle: 'dashed',
  },
  couponCardLeft: { flex: 1 },
  couponCodeTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
  },
  couponCodeTagText: { color: '#2E7D32', fontWeight: '800', fontSize: 13, letterSpacing: 1 },
  couponDiscount: { fontSize: 15, fontWeight: '700', color: '#222', marginBottom: 3 },
  couponDesc: { fontSize: 12, color: '#666', marginBottom: 4 },
  couponMeta: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  couponMetaText: { fontSize: 11, color: '#999' },
  couponApplyBtn: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 12,
  },
  couponApplyBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
})

export default Cart
