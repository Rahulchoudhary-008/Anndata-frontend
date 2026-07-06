import React, { useState, useCallback, useEffect, memo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';
import { addAddressApi, deleteAddressApi } from './Utils/auth';

// Address Card Component
const AddressCard = memo(({ address, onEdit, onDelete, onSetDefault, onSelect, isSelected }) => (
  <TouchableOpacity
    style={[
      styles.addressCard,
      isSelected && { borderWidth: 2, borderColor: '#4CAF50' }
    ]}
    onPress={() => onSelect(address)}
  >
    <View style={styles.addressCard}>
      <View style={styles.addressHeader}>
        <Text style={styles.addressName}>{address.label || 'Address'}</Text>
        {address.isDefault && (
          <View style={styles.defaultBadge}>
            <Icon name="star" size={14} color="#fff" />
            <Text style={styles.defaultText}>Default</Text>
          </View>
        )}
      </View>
      <Text style={styles.addressText}>{address.line1}</Text>
      <Text style={styles.addressText}>{address.city}{address.state ? `, ${address.state}` : ''} {address.pincode}</Text>

      <View style={styles.addressActions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => onEdit(address)}>
          <Icon name="edit" size={18} color="#4CAF50" />
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={() => onDelete(address._id)}>
          <Icon name="delete" size={18} color="#dc3545" />
          <Text style={[styles.actionText, { color: '#dc3545' }]}>Delete</Text>
        </TouchableOpacity>

        {!address.isDefault && (
          <TouchableOpacity style={styles.actionButton} onPress={() => onSetDefault(address.id)}>
            <Icon name="star" size={18} color="#ffc107" />
            <Text style={[styles.actionText, { color: '#ffc107' }]}>Set Default</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>

  </TouchableOpacity>
));


const InputField = memo(({ label, value, onChangeText, placeholder, keyboardType, maxLength }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TextInput
      style={styles.textInput}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor="#999"
      keyboardType={keyboardType || 'default'}
      maxLength={maxLength}
    />
  </View>
));

const DeliveryAddresses = ({ navigation }) => {
  const { user, saveAuth } = useAuth()
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [modalVisible, setModalVisible] = useState(false);
  const [newAddress, setNewAddress] = useState({ label: 'Home', line1: '', city: '', state: '', pincode: '' });

  const addresses = user?.addresses || []

  const openAddModal = useCallback(() => {
    setNewAddress({ label: 'Home', line1: '', city: '', state: '', pincode: '' });
    setModalVisible(true);
  }, []);

  const handleSaveAddress = useCallback(async () => {
    if (!newAddress.line1.trim() || !newAddress.city.trim() || !newAddress.pincode.trim()) {
      Alert.alert('Error', 'Please fill address, city and pincode');
      return;
    }
    if (!/^\d{6}$/.test(newAddress.pincode)) {
      Alert.alert('Error', 'Pincode must be exactly 6 digits');
      return;
    }
    try {
      const res = await addAddressApi(newAddress)
      // res.data is updated addresses array; update user in context
      await saveAuth(null, { ...user, addresses: res.data })
      setModalVisible(false)
    } catch (err) {
      Alert.alert('Error', err?.response?.data?.message || 'Failed to save address')
    }
  }, [newAddress, user])

  const handleDeleteAddress = useCallback(async (id) => {
    Alert.alert('Delete Address', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          try {
            const res = await deleteAddressApi(id)
            await saveAuth(null, { ...user, addresses: res.data })
          } catch (err) {
            Alert.alert('Error', 'Failed to delete address')
          }
        }
      }
    ])
  }, [user])
  useEffect(() => {
    const defaultAddr = addresses.find(a => a.isDefault)

    if (defaultAddr) {
      setSelectedAddress(defaultAddr)
    }
  }, [addresses])

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
        <SafeAreaView>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Delivery Addresses</Text>
            <Text style={styles.subtitle}>Manage your delivery addresses</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main}>
        <View style={styles.content}>
          {addresses.length === 0 ? (
            <View style={styles.emptyState}>
              <Icon name="location-off" size={48} color="#6c757d" />
              <Text style={styles.emptyStateText}>No addresses saved</Text>
              <Text style={styles.emptyStateSubtext}>Add your first delivery address to get started</Text>
            </View>
          ) : (
            addresses.map(address => (
              <AddressCard
                key={address._id}
                address={address}
                onEdit={() => {}}
                onDelete={handleDeleteAddress}
                onSetDefault={() => {}}
                onSelect={(addr) => setSelectedAddress(addr)}
                isSelected={selectedAddress?._id === address._id}
              />
            ))
          )}
          <TouchableOpacity style={styles.addButton} onPress={openAddModal}>
            <Icon name="add" size={24} color="#4CAF50" />
            <Text style={styles.addButtonText}>Add New Address</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>

      {/* 🟢 Modal for Add/Edit */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {'Add New Address'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Icon name="close" size={24} color="#4CAF50" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <InputField label="Label" value={newAddress.label} onChangeText={text => setNewAddress({ ...newAddress, label: text })} placeholder="e.g. Home, Office" />
              <InputField label="Address Line" value={newAddress.line1} onChangeText={text => setNewAddress({ ...newAddress, line1: text })} placeholder="Street address" />
              <InputField label="City" value={newAddress.city} onChangeText={text => setNewAddress({ ...newAddress, city: text })} placeholder="City" />
              <InputField label="State" value={newAddress.state} onChangeText={text => setNewAddress({ ...newAddress, state: text })} placeholder="State" />
              <InputField label="Pincode" value={newAddress.pincode} onChangeText={text => setNewAddress({ ...newAddress, pincode: text.replace(/[^0-9]/g, '') })} placeholder="6-digit Pincode" keyboardType="number-pad" maxLength={6} />
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelModalButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelModalButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.saveModalButton} onPress={handleSaveAddress}>
                <Icon name="save" size={20} color="#fff" />
                <Text style={styles.saveModalButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 10,
    paddingBottom: 20,
  },
  safeArea: {
    width: '100%',
  },
  headerContent: {
    paddingHorizontal: 20,
  },
  backButton: {
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginTop: 4,
  },
  main: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  addressCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f8f9fa',
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  addressName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4CAF50',
  },
  defaultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  defaultText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  addressText: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 4,
    lineHeight: 18,
  },
  addressActions: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '600',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e3f2fd',
    padding: 16,
    borderRadius: 12,
    gap: 8,
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderStyle: 'dashed',
  },
  addButtonText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6c757d',
    marginTop: 12,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 20,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    width: '100%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4CAF50',
  },
  modalBody: {
    padding: 20,
    maxHeight: 400,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 8,
  },
  defaultOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    gap: 8,
    marginTop: 8,
  },
  defaultOptionText: {
    fontSize: 12,
    color: '#6c757d',
    flex: 1,
  },
  modalActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  cancelModalButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#6c757d',
  },
  cancelModalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  saveModalButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    gap: 8,
  },
  saveModalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DeliveryAddresses;