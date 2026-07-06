import React, { useEffect, useState } from 'react'
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ActivityIndicator, Modal, Image
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { getOrders, cancelOrder } from './Utils/order'
import { getImageUrl } from './Utils/imageUrl'
import { getCategoryImg } from './Utils/dairyImages'

const STATUS_COLOR = {
  placed: '#6c757d',
  confirmed: '#007bff',
  processing: '#fd7e14',
  shipped: '#17a2b8',
  out_for_delivery: '#17a2b8',
  delivered: '#28a745',
  cancelled: '#dc3545',
}

const STATUS_ICON = {
  placed: 'receipt',
  confirmed: 'check-circle',
  processing: 'settings',
  shipped: 'local-shipping',
  out_for_delivery: 'delivery-dining',
  delivered: 'done-all',
  cancelled: 'cancel',
}

const formatStatus = s =>
  s ? s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Placed'

const OrderHistory = ({ navigation }) => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [cancelling, setCancelling] = useState(false)

  useEffect(() => { fetchOrders() }, [])

  const fetchOrders = async () => {
    try {
      const res = await getOrders()
      // backend returns { orders: [], total }
      setOrders(res.data.orders || res.data || [])
    } catch (err) {
      console.log('Orders fetch error:', err?.response?.data)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async (orderId) => {
    setCancelling(true)
    try {
      await cancelOrder(orderId)
      setSelectedOrder(prev => prev ? { ...prev, status: 'cancelled' } : null)
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: 'cancelled' } : o))
    } catch (err) {
      alert(err?.response?.data?.message || 'Cannot cancel this order')
    } finally {
      setCancelling(false)
    }
  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#2e7d32']} style={styles.header}>
        <SafeAreaView>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>My Orders</Text>
            <Text style={styles.subtitle}>{orders.length} order{orders.length !== 1 ? 's' : ''} total</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        {orders.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="receipt-long" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No orders yet</Text>
            <Text style={styles.emptySubtext}>Place your first order to see it here</Text>
          </View>
        ) : (
          orders.map(order => (
            <TouchableOpacity
              key={order._id}
              style={styles.orderCard}
              onPress={() => setSelectedOrder(order)}
              activeOpacity={0.85}
            >
              {/* Status bar top */}
              <View style={[styles.statusStripe, { backgroundColor: STATUS_COLOR[order.status] || '#6c757d' }]} />

              <View style={styles.cardBody}>
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={styles.orderId}>Order #{order._id.slice(-8).toUpperCase()}</Text>
                    <Text style={styles.orderDate}>
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: STATUS_COLOR[order.status] || '#6c757d' }]}>
                    <Icon name={STATUS_ICON[order.status] || 'receipt'} size={12} color="#fff" />
                    <Text style={styles.statusText}>{formatStatus(order.status)}</Text>
                  </View>
                </View>

                <View style={styles.itemsPreview}>
                  {(order.items || []).slice(0, 2).map((item, i) => (
                    <Text key={i} style={styles.itemPreviewText} numberOfLines={1}>
                      • {item.name} × {item.qty}
                    </Text>
                  ))}
                  {order.items?.length > 2 && (
                    <Text style={styles.moreItems}>+{order.items.length - 2} more items</Text>
                  )}
                </View>

                <View style={styles.cardFooter}>
                  <View>
                    <Text style={styles.itemCount}>{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</Text>
                    <Text style={styles.payMethod}>{order.paymentMethod?.toUpperCase()} · {order.paymentStatus}</Text>
                  </View>
                  <View style={styles.totalBlock}>
                    <Text style={styles.totalAmount}>₹{order.totalAmount?.toFixed(2)}</Text>
                    <Text style={styles.viewReceipt}>View Receipt →</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Receipt Modal */}
      <Modal visible={!!selectedOrder} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.receiptSheet}>
            {selectedOrder && (
              <>
                {/* Receipt Header */}
                <View style={styles.receiptHeader}>
                  <View>
                    <Text style={styles.receiptTitle}>Order Receipt</Text>
                    <Text style={styles.receiptId}>#{selectedOrder._id.slice(-8).toUpperCase()}</Text>
                    <Text style={styles.receiptDate}>
                      {new Date(selectedOrder.createdAt).toLocaleString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => setSelectedOrder(null)} style={styles.closeBtn}>
                    <Icon name="close" size={24} color="#333" />
                  </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                  {/* Status Track */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Order Status</Text>
                    <View style={[styles.statusPill, { backgroundColor: STATUS_COLOR[selectedOrder.status] }]}>
                      <Icon name={STATUS_ICON[selectedOrder.status] || 'receipt'} size={16} color="#fff" />
                      <Text style={styles.statusPillText}>{formatStatus(selectedOrder.status)}</Text>
                    </View>
                    {selectedOrder.timeline?.map((step, i) => (
                      <View key={i} style={styles.timelineRow}>
                        <View style={[styles.timelineDot, { backgroundColor: STATUS_COLOR[step.status] || '#4CAF50' }]} />
                        <View style={styles.timelineContent}>
                          <Text style={styles.timelineStatus}>{formatStatus(step.status)}</Text>
                          <Text style={styles.timelineMsg}>{step.message}</Text>
                          {step.time && (
                            <Text style={styles.timelineTime}>
                              {new Date(step.time).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                            </Text>
                          )}
                        </View>
                      </View>
                    ))}
                  </View>

                  {/* Items */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Items Ordered</Text>
                    {(selectedOrder.items || []).map((item, i) => {
                      const imgUri = item.image ? getImageUrl(item.image) : null;
                      return (
                      <View key={i} style={styles.receiptItem}>
                        {imgUri
                          ? <Image source={{ uri: imgUri }} style={styles.receiptItemImg} resizeMode="cover" />
                          : <Image source={getCategoryImg(item.category)} style={styles.receiptItemImg} resizeMode="cover" />
                        }
                        <View style={styles.receiptItemLeft}>
                          <Text style={styles.receiptItemName}>{item.name}</Text>
                          <Text style={styles.receiptItemUnit}>{item.unit} × {item.qty}</Text>
                        </View>
                        <Text style={styles.receiptItemPrice}>₹{(item.price * item.qty).toFixed(2)}</Text>
                      </View>
                    )})}
                  </View>

                  {/* Bill */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Bill Details</Text>
                    <View style={styles.billRow}>
                      <Text style={styles.billLabel}>Subtotal</Text>
                      <Text style={styles.billValue}>₹{selectedOrder.subtotal?.toFixed(2)}</Text>
                    </View>
                    <View style={styles.billRow}>
                      <Text style={styles.billLabel}>Delivery Charge</Text>
                      <Text style={styles.billValue}>₹{selectedOrder.deliveryCharge}</Text>
                    </View>
                    <View style={styles.billRow}>
                      <Text style={styles.billLabel}>GST</Text>
                      <Text style={styles.billValue}>₹{selectedOrder.gstAmount}</Text>
                    </View>
                    {selectedOrder.discount > 0 && (
                      <View style={styles.billRow}>
                        <Text style={[styles.billLabel, { color: '#28a745' }]}>
                          Discount {selectedOrder.couponCode ? `(${selectedOrder.couponCode})` : ''}
                        </Text>
                        <Text style={[styles.billValue, { color: '#28a745' }]}>-₹{selectedOrder.discount}</Text>
                      </View>
                    )}
                    <View style={[styles.billRow, styles.billTotal]}>
                      <Text style={styles.billTotalLabel}>Total Paid</Text>
                      <Text style={styles.billTotalValue}>₹{selectedOrder.totalAmount?.toFixed(2)}</Text>
                    </View>
                  </View>

                  {/* Delivery Address */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Delivery Address</Text>
                    <Text style={styles.addrText}>{selectedOrder.address?.line1}</Text>
                    <Text style={styles.addrText}>
                      {selectedOrder.address?.city}{selectedOrder.address?.state ? `, ${selectedOrder.address.state}` : ''} — {selectedOrder.address?.pincode}
                    </Text>
                  </View>

                  {/* Payment */}
                  <View style={[styles.section, { marginBottom: 8 }]}>
                    <Text style={styles.sectionTitle}>Payment</Text>
                    <View style={styles.payRow}>
                      <Icon name={selectedOrder.paymentMethod === 'cod' ? 'payments' : 'credit-card'} size={20} color="#4CAF50" />
                      <Text style={styles.payText}>
                        {selectedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Razorpay (Online)'}
                      </Text>
                      <View style={[
                        styles.payStatus,
                        { backgroundColor: selectedOrder.paymentStatus === 'paid' ? '#28a745' : '#ffc107' }
                      ]}>
                        <Text style={styles.payStatusText}>{selectedOrder.paymentStatus?.toUpperCase()}</Text>
                      </View>
                    </View>
                  </View>

                  {/* Cancel Button */}
                  {['placed', 'confirmed'].includes(selectedOrder.status) && (
                    <TouchableOpacity
                      style={styles.cancelBtn}
                      onPress={() => handleCancel(selectedOrder._id)}
                      disabled={cancelling}
                    >
                      {cancelling
                        ? <ActivityIndicator color="#dc3545" />
                        : <Text style={styles.cancelBtnText}>Cancel Order</Text>
                      }
                    </TouchableOpacity>
                  )}

                  <View style={{ height: 30 }} />
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  header: { paddingBottom: 20 },
  headerContent: { paddingHorizontal: 20, paddingTop: 8 },
  title: { fontSize: 24, fontWeight: '700', color: '#fff', marginTop: 8 },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 2 },
  content: { padding: 16 },
  emptyState: { alignItems: 'center', marginTop: 80 },
  emptyText: { fontSize: 20, fontWeight: '700', color: '#333', marginTop: 16 },
  emptySubtext: { fontSize: 14, color: '#999', marginTop: 6 },
  orderCard: {
    backgroundColor: '#fff', borderRadius: 14, marginBottom: 14,
    overflow: 'hidden', elevation: 3,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 6,
  },
  statusStripe: { height: 4, width: '100%' },
  cardBody: { padding: 16 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  orderId: { fontSize: 15, fontWeight: '700', color: '#1a1a2e' },
  orderDate: { fontSize: 12, color: '#999', marginTop: 2 },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20,
  },
  statusText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  itemsPreview: { marginBottom: 10 },
  itemPreviewText: { fontSize: 13, color: '#555', marginBottom: 2 },
  moreItems: { fontSize: 12, color: '#999', fontStyle: 'italic' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  itemCount: { fontSize: 13, color: '#666' },
  payMethod: { fontSize: 11, color: '#999', marginTop: 2 },
  totalBlock: { alignItems: 'flex-end' },
  totalAmount: { fontSize: 18, fontWeight: '800', color: '#4CAF50' },
  viewReceipt: { fontSize: 11, color: '#4CAF50', marginTop: 2 },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  receiptSheet: {
    backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    maxHeight: '92%', padding: 20,
  },
  receiptHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    marginBottom: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  receiptTitle: { fontSize: 20, fontWeight: '700', color: '#1a1a2e' },
  receiptId: { fontSize: 14, color: '#4CAF50', fontWeight: '600', marginTop: 2 },
  receiptDate: { fontSize: 12, color: '#999', marginTop: 2 },
  closeBtn: { padding: 4 },
  section: {
    backgroundColor: '#f9fafb', borderRadius: 12, padding: 14,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#333', marginBottom: 10 },
  statusPill: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, marginBottom: 12,
  },
  statusPillText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  timelineRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  timelineDot: { width: 10, height: 10, borderRadius: 5, marginTop: 3, marginRight: 10 },
  timelineContent: { flex: 1 },
  timelineStatus: { fontSize: 13, fontWeight: '600', color: '#333' },
  timelineMsg: { fontSize: 12, color: '#666', marginTop: 1 },
  timelineTime: { fontSize: 11, color: '#999', marginTop: 1 },
  receiptItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  receiptItemImg: { width: 44, height: 44, borderRadius: 8, marginRight: 10 },
  receiptItemLeft: { flex: 1 },
  receiptItemName: { fontSize: 14, fontWeight: '600', color: '#333' },
  receiptItemUnit: { fontSize: 12, color: '#999', marginTop: 2 },
  receiptItemPrice: { fontSize: 14, fontWeight: '700', color: '#1a1a2e' },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  billLabel: { fontSize: 14, color: '#666' },
  billValue: { fontSize: 14, color: '#333', fontWeight: '500' },
  billTotal: {
    borderTopWidth: 1, borderTopColor: '#ddd',
    marginTop: 6, paddingTop: 10,
  },
  billTotalLabel: { fontSize: 15, fontWeight: '700', color: '#1a1a2e' },
  billTotalValue: { fontSize: 18, fontWeight: '800', color: '#4CAF50' },
  addrText: { fontSize: 14, color: '#555', lineHeight: 20 },
  payRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  payText: { flex: 1, fontSize: 14, color: '#333', fontWeight: '500' },
  payStatus: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  payStatusText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  cancelBtn: {
    borderWidth: 1.5, borderColor: '#dc3545', borderRadius: 10,
    padding: 14, alignItems: 'center', marginTop: 4,
  },
  cancelBtnText: { color: '#dc3545', fontWeight: '700', fontSize: 15 },
})

export default OrderHistory
