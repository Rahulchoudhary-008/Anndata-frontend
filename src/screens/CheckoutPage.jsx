import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useCart } from '../context/CartContext';
import { createOrder } from './Utils/order';
import AsyncStorage from '@react-native-async-storage/async-storage'

const CheckoutPage = ({ navigation }) => {

  const { cart, totalPrice, clearCart } = useCart();
  const cartItems = cart?.items || [];

  const [deliveryAddress, setDeliveryAddress] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });

  useEffect(() => {
    const loadAddress = async () => {
      try {
        const data = await AsyncStorage.getItem('selectedAddress')

        console.log("LOADED RAW:", data)

        if (data) {
          const parsed = JSON.parse(data)

          console.log("PARSED:", parsed)

          setDeliveryAddress({
            fullName: parsed.name || '',
            phone: '',
            address: parsed.address || '',
            city: parsed.city || '',
            pincode: parsed.zipCode || ''
          })
        }
      } catch (err) {
        console.log("ERROR:", err)
      }
    }

    loadAddress()
  }, [])

  const [selectedPayment, setSelectedPayment] = useState('cash');

  // 🔥 PLACE ORDER FUNCTION
  const handlePlaceOrder = async () => {

    if (
      !deliveryAddress.fullName ||
      !deliveryAddress.phone ||
      !deliveryAddress.address ||
      !deliveryAddress.city ||
      !deliveryAddress.pincode
    ) {
      Alert.alert('Error', 'Please fill all delivery details');
      return;
    }

    try {
      await createOrder({
        ...deliveryAddress,
        paymentMethod: selectedPayment
      });

      await clearCart();

      Alert.alert(
        'Order Confirmed!',
        `Total Amount: ₹${totalPrice}`,
        [
          {
            text: 'OK',
            onPress: () =>
              navigation.navigate('Profile', {
                screen: 'OrderHistory'
              })
          }
        ]
      );

    } catch (err) {
      console.log('Order error:', err?.response?.data);
      Alert.alert('Error', 'Failed to place order');
    }

  };

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={20} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 20 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* DELIVERY ADDRESS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>

          <TextInput
            style={styles.input}
            placeholder="Full Name"
            value={deliveryAddress.fullName}
            onChangeText={(text) =>
              setDeliveryAddress(prev => ({ ...prev, fullName: text }))
            }
          />


          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            keyboardType="phone-pad"
            value={deliveryAddress.phone}
            onChangeText={(text) =>
              setDeliveryAddress(prev => ({ ...prev, phone: text }))
            }
          />

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Full Address"
            multiline
            value={deliveryAddress.address}
            onChangeText={(text) =>
              setDeliveryAddress(prev => ({ ...prev, address: text }))
            }
          />

          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="City"
              value={deliveryAddress.city}
              onChangeText={(text) =>
                setDeliveryAddress(prev => ({ ...prev, city: text }))
              }
            />

            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="Pincode"
              keyboardType="numeric"
              value={deliveryAddress.pincode}
              onChangeText={(text) =>
                setDeliveryAddress(prev => ({ ...prev, pincode: text }))
              }
            />
          </View>
        </View>

        {/* PAYMENT METHOD */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>

          {['cash', 'card', 'upi'].map(method => (
            <TouchableOpacity
              key={method}
              style={[
                styles.paymentOption,
                selectedPayment === method && styles.paymentOptionSelected
              ]}
              onPress={() => setSelectedPayment(method)}
            >
              <Icon
                name={
                  selectedPayment === method
                    ? 'check-circle'
                    : 'circle'
                }
                size={20}
                color="#4CAF50"
              />
              <Text style={styles.paymentText}>
                {method === 'cash'
                  ? 'Cash on Delivery'
                  : method === 'card'
                    ? 'Credit/Debit Card'
                    : 'UPI Payment'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ORDER SUMMARY */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>

          {cartItems.map(item => (
            <View key={item.product._id} style={styles.orderItem}>
              <Text style={styles.orderItemName}>
                {item.product.name}
              </Text>
              <Text style={styles.orderItemQuantity}>
                x{item.qty}
              </Text>
              <Text style={styles.orderItemPrice}>
                ₹{item.product.price * item.qty}
              </Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{totalPrice}</Text>
          </View>

        </View>

      </ScrollView>

      {/* FOOTER */}
      <View style={styles.checkoutFooter}>
        <View style={styles.footerTotal}>
          <Text style={styles.footerTotalText}>
            Total: ₹{totalPrice}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.placeOrderButton}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.placeOrderText}>
            Place Order
          </Text>
        </TouchableOpacity>
      </View>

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
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    padding: 16,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  inputGroup: {
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    marginBottom: 8,
  },
  paymentOptionSelected: {
    borderColor: '#4CAF50',
    backgroundColor: '#f1f8e9',
  },
  paymentText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  orderItemName: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  orderItemQuantity: {
    fontSize: 14,
    color: '#666',
    marginHorizontal: 8,
  },
  orderItemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  checkoutFooter: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerTotal: {
    flex: 1,
  },
  footerTotalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  placeOrderButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  placeOrderText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CheckoutPage;