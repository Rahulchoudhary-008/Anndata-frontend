import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, SafeAreaView, Alert, Modal, PermissionsAndroid, ActivityIndicator, Platform, Linking
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import IconM from 'react-native-vector-icons/MaterialIcons';
import RazorpayCheckout from 'react-native-razorpay';
import Geolocation from '@react-native-community/geolocation';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder, verifyPayment } from './Utils/order';
import { getOrderCharges } from './Utils/product';
import { addAddressApi } from './Utils/auth';

const CheckoutPage = ({ navigation }) => {
  const { cart, totalPrice, clearCart } = useCart();
  const { user, refreshUser } = useAuth();
  const cartItems = cart?.items || [];
  const savedAddresses = user?.addresses || [];

  const [deliveryCharge, setDeliveryCharge] = useState(40);
  const [gstPercent, setGstPercent] = useState(5);
  const [selectedSaved, setSelectedSaved] = useState(null);
  const [showAddrModal, setShowAddrModal] = useState(false);
  const [manualAddress, setManualAddress] = useState({
    label: 'Home', line1: '', city: '', state: '', pincode: '', phone: ''
  });
  const [useManual, setUseManual] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('cod');
  const [placing, setPlacing] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [successModal, setSuccessModal] = useState({ visible: false, total: 0, offerSave: false });

  useEffect(() => {
    getOrderCharges()
      .then(d => { setDeliveryCharge(d.deliveryCharge ?? 40); setGstPercent(d.gstPercent ?? 5); })
      .catch(() => {});
    // Pre-select default address
    const def = savedAddresses.find(a => a.isDefault) || savedAddresses[0];
    if (def) setSelectedSaved(def);
    else setUseManual(true);
  }, []);

  const fetchCurrentLocation = async () => {
    if (Platform.OS === 'android') {
      const status = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      if (!status) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          { title: 'Location Permission', message: 'Anndata needs your location to fill delivery address automatically.', buttonPositive: 'Allow', buttonNegative: 'Deny' }
        );
        if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN || granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert(
            'Location Permission Required',
            'Please enable location permission for Anndata in Settings.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Settings', onPress: () => Linking.openSettings() },
            ]
          );
          return;
        }
      }
    }
    setLocLoading(true);
    setUseManual(true);
    Geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${coords.latitude}&lon=${coords.longitude}&format=json`,
            { headers: { 'User-Agent': 'AnnDataApp/1.0' } }
          );
          const data = await res.json();
          const addr = data.address || {};
          setManualAddress(prev => ({
            ...prev,
            line1: [addr.road, addr.neighbourhood, addr.suburb].filter(Boolean).join(', ') || addr.display_name?.split(',')[0] || '',
            city: addr.city || addr.town || addr.village || addr.county || '',
            state: addr.state || '',
            pincode: addr.postcode || '',
          }));
        } catch {
          Alert.alert('Error', 'Could not fetch address. Please enter manually.');
        } finally {
          setLocLoading(false);
        }
      },
      (error) => {
        setLocLoading(false);
        if (error.code === 2) {
          // GPS off / location services disabled
          Alert.alert(
            'GPS is Off',
            'Please enable Location / GPS on your device.',
            [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Open Location Settings',
                onPress: () => Linking.openURL('android.settings.LOCATION_SOURCE_SETTINGS').catch(() => Linking.openSettings()),
              },
            ]
          );
        } else if (error.code === 1) {
          Alert.alert(
            'Permission Denied',
            'Location permission denied. Please allow it from Settings.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Settings', onPress: () => Linking.openSettings() },
            ]
          );
        } else {
          Alert.alert('Location Error', 'Could not get location. Make sure GPS is on and try again.');
        }
      },
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 10000 }
    );
  };

  const couponDiscount = cart?.discount || 0;
  const gstAmount = parseFloat(((totalPrice * gstPercent) / 100).toFixed(2));
  const grandTotal = parseFloat((totalPrice + gstAmount + deliveryCharge - couponDiscount).toFixed(2));

  const activeAddress = useManual ? manualAddress : selectedSaved;

  const goAfterOrder = (tab) => {
    // Pop Checkout off the CartStack so Cart tab is clean
    navigation.popToTop();
    // Then switch to the desired tab
    navigation.getParent()?.navigate(tab);
  };

  const showOrderSuccess = (total) => {
    const shouldOfferSave = useManual && manualAddress.line1?.trim();
    setSuccessModal({ visible: true, total, offerSave: !!shouldOfferSave });
  };

  const handleSaveAndViewOrders = async () => {
    try {
      await addAddressApi({
        label: manualAddress.label || 'Home',
        line1: manualAddress.line1,
        city: manualAddress.city,
        state: manualAddress.state || '',
        pincode: manualAddress.pincode,
      });
      await refreshUser();
    } catch {}
    setSuccessModal({ visible: false, total: 0, offerSave: false });
    goAfterOrder('Profile');
  };

  const handlePlaceOrder = async () => {
    if (!activeAddress?.line1?.trim() || !activeAddress?.city?.trim() || !activeAddress?.pincode?.trim()) {
      Alert.alert('Missing Address', 'Please fill in your delivery address.');
      return;
    }
    if (!/^\d{6}$/.test(activeAddress.pincode)) {
      Alert.alert('Invalid Pincode', 'Pincode must be exactly 6 digits.');
      return;
    }
    const phone = activeAddress?.phone?.trim() || user?.phone?.trim() || '';
    if (!phone || !/^\d{10}$/.test(phone)) {
      Alert.alert('Phone Number Required', 'Please enter a valid 10-digit contact number to place order.');
      return;
    }
    setPlacing(true);
    try {
      const res = await createOrder({
        address: {
          label: activeAddress.label || 'Home',
          line1: activeAddress.line1,
          city: activeAddress.city,
          state: activeAddress.state || '',
          pincode: activeAddress.pincode,
          phone: activeAddress.phone || user?.phone || '',
        },
        paymentMethod: selectedPayment,
      });

      if (selectedPayment === 'razorpay') {
        const { order, razorpayOrder, razorpayKeyId } = res.data;
        if (!razorpayOrder) {
          Alert.alert('Payment Error', 'Could not initiate payment. Make sure backend is running and try again.');
          setPlacing(false);
          return;
        }
        const options = {
          description: 'Anndata Order Payment',
          image: 'https://i.imgur.com/3g7nmJC.png',
          currency: razorpayOrder.currency,
          key: razorpayKeyId,
          amount: razorpayOrder.amount,
          order_id: razorpayOrder.id,
          name: 'Anndata',
          prefill: {
            email: user?.email || '',
            contact: user?.phone || '',
            name: user?.name || '',
          },
          theme: { color: '#4CAF50' },
        };
        RazorpayCheckout.open(options)
          .then(async (paymentData) => {
            try {
              await verifyPayment({
                razorpayOrderId: paymentData.razorpay_order_id,
                razorpayPaymentId: paymentData.razorpay_payment_id,
                razorpaySignature: paymentData.razorpay_signature,
              });
              await clearCart();
              showOrderSuccess(grandTotal);
            } catch {
              Alert.alert('Verification Failed', 'Payment done but verification failed. Contact support.');
            } finally {
              setPlacing(false);
            }
          })
          .catch(() => {
            Alert.alert('Payment Cancelled', 'Payment was cancelled.');
            setPlacing(false);
          });
        return;
      }

      // COD
      await clearCart();
      showOrderSuccess(grandTotal);
    } catch (err) {
      Alert.alert('Order Failed', err?.response?.data?.message || 'Could not place order. Check your connection and try again.');
    } finally {
      if (selectedPayment !== 'razorpay') setPlacing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={20} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 20 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* ── Delivery Address ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Delivery Address</Text>
            <TouchableOpacity style={styles.locBtn} onPress={fetchCurrentLocation} disabled={locLoading}>
              {locLoading
                ? <ActivityIndicator size="small" color="#4CAF50" />
                : <><IconM name="my-location" size={15} color="#4CAF50" /><Text style={styles.locBtnText}>Use Current Location</Text></>
              }
            </TouchableOpacity>
          </View>

          {savedAddresses.length > 0 && (
            <>
              {savedAddresses.map(addr => (
                <TouchableOpacity
                  key={addr._id}
                  style={[styles.addrOption, !useManual && selectedSaved?._id === addr._id && styles.addrOptionActive]}
                  onPress={() => { setSelectedSaved(addr); setUseManual(false); }}
                >
                  <View style={styles.addrRadio}>
                    <View style={[styles.radioOuter, !useManual && selectedSaved?._id === addr._id && styles.radioOuterActive]}>
                      {!useManual && selectedSaved?._id === addr._id && <View style={styles.radioInner} />}
                    </View>
                  </View>
                  <View style={styles.addrInfo}>
                    <Text style={styles.addrLabel}>{addr.label || 'Address'}</Text>
                    <Text style={styles.addrLine}>{addr.line1}</Text>
                    <Text style={styles.addrLine}>{addr.city}{addr.state ? `, ${addr.state}` : ''} — {addr.pincode}</Text>
                  </View>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={[styles.addrOption, useManual && styles.addrOptionActive]}
                onPress={() => setUseManual(true)}
              >
                <View style={styles.addrRadio}>
                  <View style={[styles.radioOuter, useManual && styles.radioOuterActive]}>
                    {useManual && <View style={styles.radioInner} />}
                  </View>
                </View>
                <Text style={[styles.addrLabel, { marginTop: 0 }]}>Enter new address</Text>
              </TouchableOpacity>
            </>
          )}

          {(useManual || savedAddresses.length === 0) && (
            <View style={styles.manualForm}>
              {[
                { key: 'line1', placeholder: 'Street / House No.', label: 'Address' },
                { key: 'city', placeholder: 'City', label: 'City' },
                { key: 'state', placeholder: 'State (optional)', label: 'State' },
                { key: 'pincode', placeholder: 'Pincode (6 digits)', label: 'Pincode', keyboardType: 'number-pad', maxLength: 6, numericOnly: true },
                { key: 'phone', placeholder: 'Contact number', label: 'Phone', keyboardType: 'number-pad', maxLength: 10, numericOnly: true },
              ].map(f => (
                <TextInput
                  key={f.key}
                  style={styles.input}
                  placeholder={f.placeholder}
                  placeholderTextColor="#aaa"
                  value={manualAddress[f.key]}
                  onChangeText={v => setManualAddress(prev => ({ ...prev, [f.key]: f.numericOnly ? v.replace(/[^0-9]/g, '') : v }))}
                  keyboardType={f.keyboardType || 'default'}
                  maxLength={f.maxLength}
                />
              ))}
            </View>
          )}
        </View>

        {/* ── Payment Method ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          {[
            { id: 'cod', label: 'Cash on Delivery', icon: 'money' },
            { id: 'razorpay', label: 'Pay Online (Razorpay)', icon: 'credit-card' },
          ].map(m => (
            <TouchableOpacity
              key={m.id}
              style={[styles.payOption, selectedPayment === m.id && styles.payOptionActive, m.disabled && { opacity: 0.45 }]}
              onPress={() => setSelectedPayment(m.id)}
            >
              <Icon name={selectedPayment === m.id ? 'check-circle' : 'circle-o'} size={20} color="#4CAF50" />
              <Icon name={m.icon} size={18} color="#666" style={{ marginLeft: 8 }} />
              <Text style={styles.payLabel}>{m.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Order Summary ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          {cartItems.map(item => (
            <View key={item.product._id} style={styles.orderItem}>
              <Text style={styles.orderItemName}>{item.product.name}</Text>
              <Text style={styles.orderItemQty}>×{item.qty}</Text>
              <Text style={styles.orderItemPrice}>₹{(item.product.price * item.qty).toFixed(2)}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.billRow}><Text style={styles.billLabel}>Subtotal</Text><Text style={styles.billValue}>₹{totalPrice.toFixed(2)}</Text></View>
          <View style={styles.billRow}><Text style={styles.billLabel}>Delivery</Text><Text style={styles.billValue}>₹{deliveryCharge}</Text></View>
          <View style={styles.billRow}><Text style={styles.billLabel}>GST ({gstPercent}%)</Text><Text style={styles.billValue}>₹{gstAmount}</Text></View>
          {couponDiscount > 0 && (
            <View style={styles.billRow}>
              <Text style={[styles.billLabel, { color: '#4CAF50' }]}>Coupon Discount {cart?.couponCode ? `(${cart.couponCode})` : ''}</Text>
              <Text style={[styles.billValue, { color: '#4CAF50' }]}>-₹{couponDiscount.toFixed(2)}</Text>
            </View>
          )}
          <View style={[styles.billRow, styles.billTotalRow]}>
            <Text style={styles.billTotalLabel}>Grand Total</Text>
            <Text style={styles.billTotalValue}>₹{grandTotal}</Text>
          </View>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Total Payable</Text>
          <Text style={styles.footerTotal}>₹{grandTotal}</Text>
        </View>
        <TouchableOpacity
          style={[styles.placeBtn, placing && { opacity: 0.7 }]}
          onPress={handlePlaceOrder}
          disabled={placing}
        >
          <Text style={styles.placeBtnText}>{placing ? 'Placing...' : 'Place Order'}</Text>
        </TouchableOpacity>
      </View>

      {/* ── Order Success Modal ── */}
      <Modal visible={successModal.visible} transparent animationType="fade">
        <View style={styles.successOverlay}>
          <View style={styles.successCard}>
            {/* Checkmark */}
            <View style={styles.successIconWrap}>
              <IconM name="check-circle" size={64} color="#4CAF50" />
            </View>

            <Text style={styles.successTitle}>Order Placed!</Text>
            <Text style={styles.successSubtitle}>Your order has been confirmed</Text>

            <View style={styles.successAmtRow}>
              <Text style={styles.successAmtLabel}>Total Paid</Text>
              <Text style={styles.successAmt}>₹{successModal.total}</Text>
            </View>

            {successModal.offerSave && (
              <View style={styles.saveAddrBox}>
                <IconM name="location-on" size={16} color="#4CAF50" />
                <Text style={styles.saveAddrText}>Save this address for future orders?</Text>
              </View>
            )}

            <View style={styles.successBtns}>
              {successModal.offerSave ? (
                <>
                  <TouchableOpacity style={styles.successBtnPrimary} onPress={handleSaveAndViewOrders}>
                    <IconM name="bookmark" size={16} color="#fff" />
                    <Text style={styles.successBtnPrimaryText}>Save & View Orders</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.successBtnOutline} onPress={() => { setSuccessModal({ visible: false, total: 0, offerSave: false }); goAfterOrder('Profile'); }}>
                    <Text style={styles.successBtnOutlineText}>View Orders</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.successBtnGhost} onPress={() => { setSuccessModal({ visible: false, total: 0, offerSave: false }); goAfterOrder('Home'); }}>
                    <Text style={styles.successBtnGhostText}>Continue Shopping</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <TouchableOpacity style={styles.successBtnPrimary} onPress={() => { setSuccessModal({ visible: false, total: 0, offerSave: false }); goAfterOrder('Profile'); }}>
                    <IconM name="receipt" size={16} color="#fff" />
                    <Text style={styles.successBtnPrimaryText}>View Orders</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.successBtnOutline} onPress={() => { setSuccessModal({ visible: false, total: 0, offerSave: false }); goAfterOrder('Home'); }}>
                    <Text style={styles.successBtnOutlineText}>Continue Shopping</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 16, backgroundColor: '#fff', elevation: 2,
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  content: { padding: 16, paddingBottom: 100 },
  section: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 14, elevation: 2 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#333' },
  locBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#e8f5e9', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#4CAF50' },
  locBtnText: { fontSize: 11, fontWeight: '700', color: '#4CAF50' },
  addrOption: {
    flexDirection: 'row', alignItems: 'center', padding: 12,
    borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 10, marginBottom: 8,
  },
  addrOptionActive: { borderColor: '#4CAF50', backgroundColor: '#f1f8e9' },
  addrRadio: { marginRight: 10 },
  radioOuter: {
    width: 20, height: 20, borderRadius: 10, borderWidth: 2,
    borderColor: '#bbb', justifyContent: 'center', alignItems: 'center',
  },
  radioOuterActive: { borderColor: '#4CAF50' },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#4CAF50' },
  addrInfo: { flex: 1 },
  addrLabel: { fontSize: 14, fontWeight: '700', color: '#333', marginBottom: 2 },
  addrLine: { fontSize: 13, color: '#666' },
  manualForm: { marginTop: 8, gap: 8 },
  input: {
    borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 8,
    padding: 12, fontSize: 14, color: '#333', marginBottom: 8,
  },
  payOption: {
    flexDirection: 'row', alignItems: 'center', padding: 12,
    borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 10, marginBottom: 8,
  },
  payOptionActive: { borderColor: '#4CAF50', backgroundColor: '#f1f8e9' },
  payLabel: { marginLeft: 10, fontSize: 15, color: '#333' },
  orderItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  orderItemName: { flex: 1, fontSize: 14, color: '#333' },
  orderItemQty: { fontSize: 13, color: '#888', marginHorizontal: 8 },
  orderItemPrice: { fontSize: 14, fontWeight: '600', color: '#333' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 10 },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  billLabel: { fontSize: 14, color: '#666' },
  billValue: { fontSize: 14, color: '#333', fontWeight: '500' },
  billTotalRow: { borderTopWidth: 1, borderTopColor: '#eee', marginTop: 6, paddingTop: 10 },
  billTotalLabel: { fontSize: 16, fontWeight: '700', color: '#333' },
  billTotalValue: { fontSize: 18, fontWeight: '800', color: '#4CAF50' },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#fff', padding: 16, borderTopWidth: 1, borderTopColor: '#eee',
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 8,
  },
  footerLabel: { fontSize: 12, color: '#999' },
  footerTotal: { fontSize: 20, fontWeight: '800', color: '#333' },
  placeBtn: {
    backgroundColor: '#4CAF50', paddingHorizontal: 28,
    paddingVertical: 14, borderRadius: 10,
  },
  placeBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },

  successOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center', alignItems: 'center', padding: 24,
  },
  successCard: {
    backgroundColor: '#fff', borderRadius: 24,
    padding: 28, width: '100%', alignItems: 'center',
    elevation: 12,
  },
  successIconWrap: {
    width: 96, height: 96, borderRadius: 48,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 16,
  },
  successTitle: { fontSize: 26, fontWeight: '800', color: '#1a1a2e', marginBottom: 4 },
  successSubtitle: { fontSize: 14, color: '#888', marginBottom: 20 },
  successAmtRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    width: '100%', backgroundColor: '#f8f9fa', borderRadius: 12,
    paddingHorizontal: 18, paddingVertical: 14, marginBottom: 16,
  },
  successAmtLabel: { fontSize: 14, color: '#666', fontWeight: '600' },
  successAmt: { fontSize: 22, fontWeight: '900', color: '#4CAF50' },
  saveAddrBox: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#e8f5e9', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 10,
    width: '100%', marginBottom: 16,
  },
  saveAddrText: { fontSize: 13, color: '#2E7D32', fontWeight: '600', flex: 1 },
  successBtns: { width: '100%', gap: 10 },
  successBtnPrimary: {
    backgroundColor: '#4CAF50', borderRadius: 12,
    paddingVertical: 14, flexDirection: 'row',
    justifyContent: 'center', alignItems: 'center', gap: 8,
  },
  successBtnPrimaryText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  successBtnOutline: {
    borderWidth: 1.5, borderColor: '#4CAF50', borderRadius: 12,
    paddingVertical: 13, alignItems: 'center',
  },
  successBtnOutlineText: { color: '#4CAF50', fontWeight: '700', fontSize: 15 },
  successBtnGhost: { paddingVertical: 10, alignItems: 'center' },
  successBtnGhostText: { color: '#999', fontSize: 14, fontWeight: '500' },
});

export default CheckoutPage;
