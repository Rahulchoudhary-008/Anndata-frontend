import React, { useState, useContext } from 'react';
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
import { useCart } from './Search';
import { getSubtotal, getHandlingCharge, getGST, getGrandTotal } from '../Utiles/helpers';



const CheckoutPage = ({ navigation }) => {
    const { cartItems, getTotalPrice, clearCart } = useCart();
    const [deliveryAddress, setDeliveryAddress] = useState({
        fullName: '',
        phone: '',
        address: '',
        city: '',
        pincode: ''
    });
    const [selectedPayment, setSelectedPayment] = useState('cash');

    const handlePlaceOrder = () => {
        if (!deliveryAddress.fullName || !deliveryAddress.phone || !deliveryAddress.address || !deliveryAddress.city || !deliveryAddress.pincode) {
            Alert.alert('Error', 'Please fill all the delivery details');
            return;
        }

        Alert.alert(
            'Order Confirmed!',
            `Your order has been placed successfully!\nTotal Amount: ₹${getTotalPrice()}\nExpected delivery: Tomorrow morning`,
            [
                {
                    text: 'OK',
                    onPress: () => {
                        clearCart();
                        navigation.navigate('Home');
                    }
                }
            ]
        );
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

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Delivery Address */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Delivery Address</Text>
                    <View style={styles.inputGroup}>
                        <TextInput
                            style={styles.input}
                            placeholder="Full Name"
                            value={deliveryAddress.fullName}
                            onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, fullName: text }))}
                            placeholderTextColor={"#888888"}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Phone Number"
                            keyboardType="phone-pad"
                            value={deliveryAddress.phone}
                            onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, phone: text }))}
                            placeholderTextColor={"#888888"}
                        />
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Full Address"
                            multiline
                            numberOfLines={3}
                            value={deliveryAddress.address}
                            onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, address: text }))}
                            placeholderTextColor={"#888888"}
                        />
                        <View style={styles.row}>
                            <TextInput
                                style={[styles.input, styles.halfInput]}
                                placeholder="City"
                                value={deliveryAddress.city}
                                onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, city: text }))}
                                placeholderTextColor={"#888888"}
                            />
                            <TextInput
                                style={[styles.input, styles.halfInput]}
                                placeholder="Pincode"
                                keyboardType="numeric"
                                value={deliveryAddress.pincode}
                                onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, pincode: text }))}
                                placeholderTextColor={"#888888"}
                            />
                        </View>
                    </View>
                </View>

                {/* Payment Method */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Payment Method</Text>
                    <TouchableOpacity
                        style={[
                            styles.paymentOption,
                            selectedPayment === 'cash' && styles.paymentOptionSelected
                        ]}
                        onPress={() => setSelectedPayment('cash')}
                    >
                        <Icon
                            name={selectedPayment === 'cash' ? 'check-circle' : 'circle'}
                            size={20}
                            color="#4CAF50"
                        />
                        <Text style={styles.paymentText}>Cash on Delivery</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.paymentOption,
                            selectedPayment === 'card' && styles.paymentOptionSelected
                        ]}
                        onPress={() => setSelectedPayment('card')}
                    >
                        <Icon
                            name={selectedPayment === 'card' ? 'check-circle' : 'circle'}
                            size={20}
                            color="#4CAF50"
                        />
                        <Text style={styles.paymentText}>Credit/Debit Card</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.paymentOption,
                            selectedPayment === 'upi' && styles.paymentOptionSelected
                        ]}
                        onPress={() => setSelectedPayment('upi')}
                    >
                        <Icon
                            name={selectedPayment === 'upi' ? 'check-circle' : 'circle'}
                            size={20}
                            color="#4CAF50"
                        />
                        <Text style={styles.paymentText}>UPI Payment</Text>
                    </TouchableOpacity>
                </View>

                {/* Order Summary */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Order Summary</Text>

                    {/* Order Items */}
                    {cartItems.map(item => (
                        <View key={item.id} style={styles.orderItem}>
                            <Text style={styles.orderItemName}>{item.name}</Text>
                            <Text style={styles.orderItemQuantity}>x{item.quantity}</Text>
                            <Text style={styles.orderItemPrice}>₹{item.price * item.quantity}</Text>
                        </View>
                    ))}

                    <View style={styles.divider} />

                    {/* Subtotal */}
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Subtotal</Text>
                        <Text style={styles.totalValue}>₹{getSubtotal(cartItems)}</Text>
                    </View>

                    {/* Handling Charge */}
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Handling Charge</Text>
                        <Text style={styles.totalValue}>₹{getHandlingCharge(cartItems)}</Text>
                    </View>

                    {/* GST */}
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Applicable GST included</Text>
                        <Text style={styles.totalValue}>₹{getGST(cartItems)}</Text>
                    </View>

                    <View style={styles.divider} />

                </View>
            </ScrollView>

            {/* Checkout Footer */}
            <View style={styles.checkoutFooter}>
                <View style={styles.footerTotal}>
                    <Text style={styles.footerTotalText}>Total: ₹{getGrandTotal(cartItems)}</Text>
                </View>
                <TouchableOpacity style={styles.placeOrderButton} onPress={handlePlaceOrder}>
                    <Text style={styles.placeOrderText}>Place Order</Text>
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