import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Notifications = ({ navigation }) => {
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotions: false,
    newArrivals: true,
    priceDrops: true,
    securityAlerts: true,
    newsletter: false
  });

  const toggleSwitch = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const NotificationItem = ({ icon, title, description, value, onValueChange }) => (
    <View style={styles.notificationItem}>
      <View style={styles.notificationIcon}>
        <Icon name={icon} size={24} color="#4CAF50" />
      </View>
      <View style={styles.notificationContent}>
        <Text style={styles.notificationTitle}>{title}</Text>
        <Text style={styles.notificationDescription}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#e9ecef', true: '#4CAF50' }}
        thumbColor={value ? '#fff' : '#f4f3f4'}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Notifications</Text>
            <Text style={styles.subtitle}>Manage your notification preferences</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main}>
        <View style={styles.content}>
          <NotificationItem
            icon="local-shipping"
            title="Order Updates"
            description="Updates about your orders and deliveries"
            value={notifications.orderUpdates}
            onValueChange={() => toggleSwitch('orderUpdates')}
          />
          
          <NotificationItem
            icon="local-offer"
            title="Promotions & Offers"
            description="Special offers and discount coupons"
            value={notifications.promotions}
            onValueChange={() => toggleSwitch('promotions')}
          />
          
          <NotificationItem
            icon="new-releases"
            title="New Arrivals"
            description="Notifications about new products"
            value={notifications.newArrivals}
            onValueChange={() => toggleSwitch('newArrivals')}
          />
          
          <NotificationItem
            icon="trending-down"
            title="Price Drops"
            description="Alerts when items on your wishlist go on sale"
            value={notifications.priceDrops}
            onValueChange={() => toggleSwitch('priceDrops')}
          />
          
          <NotificationItem
            icon="security"
            title="Security Alerts"
            description="Important security and account notifications"
            value={notifications.securityAlerts}
            onValueChange={() => toggleSwitch('securityAlerts')}
          />
          
          <NotificationItem
            icon="email"
            title="Newsletter"
            description="Weekly newsletter and updates"
            value={notifications.newsletter}
            onValueChange={() => toggleSwitch('newsletter')}
          />
        </View>
      </ScrollView>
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
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f8f9fa',
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  notificationDescription: {
    fontSize: 14,
    color: '#6c757d',
  },
});

export default Notifications;