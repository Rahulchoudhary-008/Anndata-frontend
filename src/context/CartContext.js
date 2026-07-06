import React, { createContext, useContext, useEffect, useState } from 'react'
import {
  getCart,
  addToCart as addApi,
  updateCart,
  removeFromCart as removeApi,
  clearCart as clearCartApi
} from '../screens/Utils/cart'
import { applyCouponApi, removeCouponApi } from '../screens/Utils/product'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] })

  const loadCart = async () => {
    try {
      const res = await getCart()
      setCart(res.data || { items: [] })
    } catch (err) {
      setCart({ items: [] })
    }
  }

  useEffect(() => {
    loadCart()
  }, [])

  // 🔥 FIXED ADD TO CART
  const addToCart = async (productId) => {
    await addApi(productId, 1)
    await loadCart()
  }

  const increaseQty = async (productId) => {
    const item = cart.items.find(
      i => i.product._id === productId
    )
    if (!item) return

    await updateCart(productId, item.qty + 1)
    await loadCart()
  }

  const decreaseQty = async (productId) => {
    const item = cart.items.find(
      i => i.product._id === productId
    )
    if (!item) return

    if (item.qty === 1) {
      await removeApi(productId)
    } else {
      await updateCart(productId, item.qty - 1)
    }

    await loadCart()
  }

  const removeFromCart = async (productId) => {
    await removeApi(productId)
    await loadCart()
  }

  const clearCart = async () => {
    await clearCartApi()
    await loadCart()
  }

  const applyCoupon = async (code) => {
    const res = await applyCouponApi(code)
    await loadCart()
    return res
  }

  const removeCoupon = async () => {
    await removeCouponApi()
    await loadCart()
  }

  const totalItems = cart.items.reduce(
    (t, i) => t + i.qty,
    0
  )

  const totalPrice = cart.items.reduce(
    (t, i) => t + i.product.price * i.qty,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)