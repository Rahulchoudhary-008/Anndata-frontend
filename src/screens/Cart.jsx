// import React, { useEffect, useState } from 'react'
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   SafeAreaView,
//   Alert
// } from 'react-native'
// import Icon from 'react-native-vector-icons/FontAwesome'
// // import {
// //   getCart,
// //   removeFromCart,
// //   clearCartApi,
// //   updateCart
// // } from './Utils/cart'
// // import { addToCart } from './Utils/cart'
// import { useCart } from '../context/CartContext'

// const Cart = ({ navigation }) => {
//   const [cart, setCart] = useState(null)
//   const [loading, setLoading] = useState(true)

//   // 🔥 Load cart from backend
//   const loadCart = async () => {
//     try {
//       const res = await getCart()
//       setCart(res.data)
//     } catch (err) {
//       const message =
//         err?.response?.data?.message ||
//         'Failed to load cart'
//       Alert.alert('Error', message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     loadCart()
//   }, [])

//   // 🔥 Remove item
//   const handleRemove = async (productId) => {
//     try {
//       await removeFromCart(productId)
//       loadCart()
//     } catch (err) {
//       Alert.alert('Error', 'Failed to remove item')
//     }
//   }

//   // 🔥 Clear cart
//   const handleClearCart = async () => {
//     try {
//       await clearCartApi()
//       loadCart()
//     } catch (err) {
//       Alert.alert('Error', 'Failed to clear cart')
//     }
//   }

//   // 🔥 Calculate total
//   const getTotalPrice = () => {
//     if (!cart?.items) return 0

//     return cart.items.reduce(
//       (total, item) =>
//         total + item.product.price * item.qty,
//       0
//     )
//   }

//   const handleIncrease = async (productId, currentQty) => {
//     console.log('INCREASE CLICKED', productId, currentQty)

//     try {
//       await updateCart(productId, currentQty + 1)
//       console.log('Sent qty:', currentQty + 1)
//       await loadCart()
//     } catch (err) {
//       console.log('Increase Error:', err?.response?.data)
//       Alert.alert('Error', 'Failed to update quantity')
//     }
//   }

//   const handleDecrease = async (productId, currentQty) => {
//     console.log('DECREASE CLICKED', productId, currentQty)

//     try {
//       if (currentQty === 1) {
//         console.log('Calling removeFromCart')
//         await removeFromCart(productId)
//       } else {
//         console.log('Calling updateCart')
//         await updateCart(productId, currentQty - 1)
//       }

//       loadCart()
//     } catch (err) {
//       console.log('ERROR RESPONSE:', err?.response)
//       Alert.alert('Error', 'Failed to update quantity')
//     }
//   }





//   // 🔥 Empty cart UI
//   if (!loading && (!cart?.items || cart.items.length === 0)) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <View style={styles.emptyCart}>
//           <Icon name="shopping-cart" size={80} color="#ccc" />
//           <Text style={styles.emptyText}>
//             Your cart is empty
//           </Text>

//           <TouchableOpacity
//             style={styles.shopBtn}
//             onPress={() => navigation.navigate('Home')}
//           >
//             <Text style={{ color: '#fff' }}>
//               Continue Shopping
//             </Text>
//           </TouchableOpacity>
//         </View>
//       </SafeAreaView>
//     )
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity
//           onPress={() => navigation.goBack()}
//         >
//           <Icon name="arrow-left" size={20} />
//         </TouchableOpacity>

//         <Text style={styles.title}>My Cart</Text>

//         <TouchableOpacity onPress={handleClearCart}>
//           <Text style={styles.clearText}>Clear</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Cart Items */}
//       <FlatList
//         data={cart?.items || []}
//         keyExtractor={(item) => item.product._id}
//         contentContainerStyle={styles.list}
//         renderItem={({ item }) => (
//           <View style={styles.item}>

//             {/* Product Image */}
//             <Image
//               source={{
//                 uri: item.product.image
//                   ? `http://10.0.2.2:8000${item.product.image}`
//                   : 'https://via.placeholder.com/100'
//               }}
//               style={styles.image}
//             />

//             {/* Product Details */}
//             <View style={styles.leftSection}>
//               <Text style={styles.name}>
//                 {item.product.name}
//               </Text>

//               <Text style={styles.price}>
//                 ₹{item.product.price}
//               </Text>

//               {/* Quantity Controls */}
//               <View style={styles.qtyContainer}>
//                 <TouchableOpacity
//                   style={styles.qtyBtn}
//                   onPress={() =>
//                     decreaseQty(item.product._id)
//                   }
//                 >
//                   <Text style={styles.qtyText}>-</Text>
//                 </TouchableOpacity>

//                 <Text style={styles.qtyValue}>{item.qty}</Text>

//                 <TouchableOpacity
//                   style={styles.qtyBtn}
//                   onPress={() =>
//                     increaseQty(item.product._id)
//                   }
//                 >
//                   <Text style={styles.qtyText}>+</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>

//             {/* Remove Button */}
//             <TouchableOpacity
//               onPress={() =>
//                 removeFromCart(item.product._id)
//               }

//             >
//               <Icon name="trash" size={20} color="red" />
//             </TouchableOpacity>

//           </View>
//         )}

//       />

//       {/* Footer */}
//       <View style={styles.footer}>
//         <Text style={styles.total}>
//           Total: ₹{getTotalPrice()}
//         </Text>

//         <TouchableOpacity
//           style={styles.checkoutBtn}
//           onPress={() =>
//             navigation.navigate('Checkout')
//           }
//         >
//           <Text style={{ color: '#fff' }}>
//             Proceed to Checkout
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   )
// }


import React, { useState } from 'react'
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  TextInput
} from 'react-native'
import Icon from 'react-native-vector-icons/FontAwesome'
import { useCart } from '../context/CartContext'


const applyCoupon = () => {
  if (coupon === 'SAVE10') {
    setDiscount(totalPrice * 0.1)
  } else if (coupon === 'FLAT100') {
    setDiscount(100)
  } else {
    setDiscount(0)
    alert('Invalid Coupon')
  }
}

const Cart = ({ navigation }) => {

  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart, totalPrice } = useCart()

  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)

  const DELIVERY_CHARGE = 40
  const GST_PERCENT = 5

  const gstAmount = (totalPrice * GST_PERCENT) / 100
  const finalAmount =
    totalPrice + gstAmount + DELIVERY_CHARGE - discount


  if (!cart?.items || cart.items.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyCart}>
          <Icon name="shopping-cart" size={80} color="#ccc" />
          <Text>Your cart is empty</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* Cart List */}
      <SafeAreaView style={{ flex: 1 }}>

        <FlatList
          data={cart.items}
          keyExtractor={(item) => item.product._id}
          contentContainerStyle={{ padding: 16, paddingBottom: 40 }}

          renderItem={({ item }) => (
            <View style={styles.cartItem}>
              <Image
                source={{
                  uri: item.product.image
                    ? `http://10.0.2.2:8000${item.product.image}`
                    : 'https://via.placeholder.com/100'
                }}
                style={styles.cartItemImage}
              />

              <View style={styles.cartItemInfo}>
                <Text style={styles.cartItemName}>
                  {item.product.name}
                </Text>

                <Text style={styles.cartItemPrice}>
                  ₹{item.product.price}
                </Text>

                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => decreaseQty(item.product._id)}
                  >
                    <Text style={styles.qtyText}>-</Text>
                  </TouchableOpacity>

                  <Text style={styles.quantityText}>
                    {item.qty}
                  </Text>

                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => increaseQty(item.product._id)}
                  >
                    <Text style={styles.qtyText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeFromCart(item.product._id)}
              >
                <Icon name="trash" size={20} color="red" />
              </TouchableOpacity>
            </View>
          )}

          ListFooterComponent={
            <>
              {/* Coupon Section */}
              <View style={styles.couponContainer}>
                <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
                  Apply Coupon
                </Text>

                <View style={styles.couponRow}>
                  <TextInput
                    placeholder="Enter Coupon Code"
                    value={coupon}
                    onChangeText={setCoupon}
                    style={styles.couponInput}
                  />

                  <TouchableOpacity
                    style={styles.applyBtn}
                    onPress={applyCoupon}
                  >
                    <Text style={{ color: '#fff' }}>Apply</Text>
                  </TouchableOpacity>
                </View>

                {discount > 0 && (
                  <Text style={styles.discountText}>
                    Discount Applied: -₹{discount.toFixed(2)}
                  </Text>
                )}
              </View>

              {/* Bill Section */}
              <View style={styles.billContainer}>
                <View style={styles.billRow}>
                  <Text>Subtotal</Text>
                  <Text>₹{totalPrice.toFixed(2)}</Text>
                </View>

                <View style={styles.billRow}>
                  <Text>Delivery Charges</Text>
                  <Text>₹{DELIVERY_CHARGE}</Text>
                </View>

                <View style={styles.billRow}>
                  <Text>GST (18%)</Text>
                  <Text>₹{gstAmount.toFixed(2)}</Text>
                </View>

                {discount > 0 && (
                  <View style={styles.billRow}>
                    <Text style={{ color: 'green' }}>Discount</Text>
                    <Text style={{ color: 'green' }}>
                      -₹{discount.toFixed(2)}
                    </Text>
                  </View>
                )}

                <View style={styles.totalDivider} />

                <View style={styles.billRow}>
                  <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
                    Total Payable
                  </Text>
                  <Text style={styles.totalAmount}>
                    ₹{finalAmount.toFixed(2)}
                  </Text>
                </View>

                <TouchableOpacity
                  style={[styles.checkoutButton, { marginTop: 16 }]}
                  onPress={() => navigation.navigate('Checkout')}
                >
                  <Text style={styles.checkoutButtonText}>
                    Proceed to Checkout
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          }
        />

      </SafeAreaView>

      {/* <View style={styles.couponContainer}>
        <Text style={styles.sectionTitle}>Apply Coupon</Text>

        <View style={styles.couponRow}>
          <TextInput
            placeholder="Enter Coupon Code"
            value={coupon}
            onChangeText={setCoupon}
            style={styles.couponInput}
          />

          <TouchableOpacity
            style={styles.applyBtn}
            onPress={applyCoupon}
          >
            <Text style={{ color: '#fff' }}>Apply</Text>
          </TouchableOpacity>
        </View>

        {discount > 0 && (
          <Text style={styles.discountText}>
            Discount Applied: -₹{discount.toFixed(2)}
          </Text>
        )}
      </View> */}

      {/* Bottom Checkout Section */}
      {/* <View style={styles.bottomBar}>

        <View style={styles.billRow}>
          <Text>Subtotal</Text>
          <Text>₹{totalPrice.toFixed(2)}</Text>
        </View>

        <View style={styles.billRow}>
          <Text>Delivery Charges</Text>
          <Text>₹{DELIVERY_CHARGE}</Text>
        </View>

        <View style={styles.billRow}>
          <Text>GST (18%)</Text>
          <Text>₹{gstAmount.toFixed(2)}</Text>
        </View>

        {discount > 0 && (
          <View style={styles.billRow}>
            <Text style={{ color: 'green' }}>Discount</Text>
            <Text style={{ color: 'green' }}>
              -₹{discount.toFixed(2)}
            </Text>
          </View>
        )}

        <View style={styles.totalDivider} />

        <View style={styles.billRow}>
          <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
            Total Payable
          </Text>
          <Text style={styles.totalAmount}>
            ₹{finalAmount.toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.checkoutButton, { marginTop: 16 }]}
          onPress={() => navigation.navigate('Checkout')}
        >
          <Text style={styles.checkoutButtonText}>
            Proceed to Checkout
          </Text>
        </TouchableOpacity>

      </View> */}

    </SafeAreaView>
  )
}

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 10 },
//   item: {
//     flexDirection: 'row',
//     marginBottom: 15,
//     alignItems: 'center'
//   },
//   image: {
//     width: 70,
//     height: 70,
//     marginRight: 10
//   },
//   qtyContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10
//   },
//   qtyBtn: {
//     fontSize: 20,
//     paddingHorizontal: 10
//   },
//   footer: {
//     padding: 15,
//     borderTopWidth: 1,
//     marginTop: 10
//   },
//   emptyCart: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center'
//   }
// })

// export default Cart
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
  clearText: {
    color: '#ff4444',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyCart: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyCartText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 16,
  },
  emptyCartSubText: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
  continueShoppingButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  continueShoppingText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cartList: {
    padding: 16,
  },
  cartItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  cartItemImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  cartItemPrice: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  cartItemUnit: {
    fontSize: 12,
    color: '#888',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
     marginTop: 6,
  },
  quantityButton: {
  backgroundColor: '#4CAF50',
  minWidth: 32,          
  height: 32,           
  borderRadius: 16,
  justifyContent: 'center',
  alignItems: 'center',
  paddingHorizontal: 6,  
},
 quantityText: {
  marginHorizontal: 10,
  fontSize: 14,
  fontWeight: 'bold',
  minWidth: 24,
  textAlign: 'center',
},
  removeButton: {
    padding: 4,
  },
  footer: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  checkoutButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 8,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2
  },

  leftSection: {
    flex: 1
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4
  },

  price: {
    color: '#4CAF50',
    fontWeight: 'bold',
    marginBottom: 4
  },

  qty: {
    color: '#555'
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 12
  },

  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8
  },

  qtyBtn: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 5
  },

  qtyText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
  textAlign: 'center',
  includeFontPadding: false,   // 🔥 Android fix
},

  qtyValue: {
    marginHorizontal: 12,
    fontWeight: 'bold'
  },
  bottomBar: {
    pbackgroundColor: '#fff',
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 20,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    bottomPadding: 3,
  },

  totalLabel: {
    fontSize: 14,
    color: '#888'
  },
  totalSection: {
    marginTop: 10
  },

  totalAmount: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4CAF50'
  },

  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50'
  },

  checkoutButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8
  },

  checkoutButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },

  cartItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3
  },

  cartItemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 14
  },
  couponContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 120,
    borderRadius: 12,
    elevation: 2
  },

  couponRow: {
    flexDirection: 'row',
    marginTop: 10
  },

  couponInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12
  },

  applyBtn: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
    marginLeft: 8
  },

  discountText: {
    marginTop: 8,
    color: 'green',
    fontWeight: 'bold'
  },

  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },

  totalDivider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 10
  },
  billContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginTop: 16,
    marginBottom: 100,
    elevation: 4
  },
  fixedBottom: {
    position: 'absolute',
    bottom: 60, // tab bar height
    left: 0,
    right: 0,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingBottom: 10
  },

  couponContainer: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 14,
    elevation: 4,
    marginBottom: 12
  },

  billContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    elevation: 6
  }

});

export default Cart;