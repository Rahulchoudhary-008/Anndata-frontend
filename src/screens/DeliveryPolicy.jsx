import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const DeliveryPolicy = ({ navigation }) => {
  const openPhone = () => {
    Linking.openURL('tel:+18002638282');
  };

  const openEmail = () => {
    Linking.openURL('mailto:support@anndata.com?subject=Delivery Inquiry');
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Delivery Policy</Text>
            <Text style={styles.subtitle}>Fresh dairy delivered to your doorstep</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.lastUpdated}>Last Updated: January 2024</Text>
          
          <View style={styles.heroSection}>
            <Icon name="local-shipping" size={40} color="#4CAF50" />
            <Text style={styles.heroTitle}>Daily Fresh Deliveries</Text>
            <Text style={styles.heroSubtitle}>
              We deliver fresh dairy products every day to ensure maximum freshness
            </Text>
          </View>

          <Text style={styles.sectionTitle}>1. DELIVERY AREAS</Text>
          <Text style={styles.paragraph}>
            We currently serve selected areas with plans to expand regularly. 
            Check the app for service availability in your location.
          </Text>
          
          <View style={styles.featureCard}>
            <Icon name="check-circle" size={20} color="#28a745" />
            <Text style={styles.featureText}>Urban and suburban areas covered</Text>
          </View>
          
          <View style={styles.featureCard}>
            <Icon name="check-circle" size={20} color="#28a745" />
            <Text style={styles.featureText}>Expanding to new locations monthly</Text>
          </View>
          
          <View style={styles.featureCard}>
            <Icon name="check-circle" size={20} color="#28a745" />
            <Text style={styles.featureText}>Real-time service area updates in app</Text>
          </View>

          <Text style={styles.sectionTitle}>2. DELIVERY SCHEDULE</Text>
          <Text style={styles.paragraph}>
            Choose from our convenient delivery slots:
          </Text>
          
          <View style={styles.deliverySlot}>
            <View style={styles.slotHeader}>
              <Icon name="brightness-5" size={20} color="#ffc107" />
              <Text style={styles.slotTitle}>Morning Delivery</Text>
            </View>
            <Text style={styles.slotTime}>6:00 AM - 10:00 AM</Text>
            <Text style={styles.slotDescription}>
              Perfect for breakfast preparation. Fresh milk and dairy delivered early.
            </Text>
          </View>
          
          <View style={styles.deliverySlot}>
            <View style={styles.slotHeader}>
              <Icon name="brightness-6" size={20} color="#fd7e14" />
              <Text style={styles.slotTitle}>Evening Delivery</Text>
            </View>
            <Text style={styles.slotTime}>4:00 PM - 8:00 PM</Text>
            <Text style={styles.slotDescription}>
              Convenient for after-work delivery. Stock up for the next day.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>3. FRESHNESS GUARANTEE</Text>
          <Text style={styles.paragraph}>
            We take extra measures to ensure product freshness:
          </Text>
          
          <View style={styles.freshnessPoint}>
            <View style={styles.pointIcon}>
              <Icon name="ac-unit" size={16} color="#4CAF50" />
            </View>
            <Text style={styles.pointText}>Temperature-controlled vehicles</Text>
          </View>
          
          <View style={styles.freshnessPoint}>
            <View style={styles.pointIcon}>
              <Icon name="schedule" size={16} color="#4CAF50" />
            </View>
            <Text style={styles.pointText}>Same-day processing and delivery</Text>
          </View>
          
          <View style={styles.freshnessPoint}>
            <View style={styles.pointIcon}>
              <Icon name="verified" size={16} color="#4CAF50" />
            </View>
            <Text style={styles.pointText}>Quality check before dispatch</Text>
          </View>
          
          <View style={styles.freshnessPoint}>
            <View style={styles.pointIcon}>
              <Icon name="update" size={16} color="#4CAF50" />
            </View>
            <Text style={styles.pointText}>Direct from dairy to doorstep</Text>
          </View>

          <Text style={styles.sectionTitle}>4. DELIVERY CHARGES</Text>
          <View style={styles.chargesTable}>
            <View style={styles.tableRow}>
              <Text style={styles.tableHeader}>Order Value</Text>
              <Text style={styles.tableHeader}>Delivery Charge</Text>
            </View>
            <View style={styles.tableRow}>
              <Text style={styles.tableCell}>Below $25</Text>
              <Text style={styles.tableCell}>$3.99</Text>
            </View>
            <View style={styles.tableRow}>
              <Text style={styles.tableCell}>$25 - $49</Text>
              <Text style={styles.tableCell}>$1.99</Text>
            </View>
            <View style={styles.tableRow}>
              <Text style={[styles.tableCell, styles.highlightCell]}>$50 and above</Text>
              <Text style={[styles.tableCell, styles.highlightCell]}>FREE</Text>
            </View>
          </View>
          
          <Text style={styles.paragraph}>
            *Minimum order value: $15{'\n'}
            *Charges may vary during promotional periods
          </Text>

          <Text style={styles.sectionTitle}>5. DELIVERY TRACKING</Text>
          <Text style={styles.paragraph}>
            Stay informed about your delivery:
          </Text>
          
          <View style={styles.trackingFeature}>
            <Icon name="gps-fixed" size={20} color="#4CAF50" />
            <View style={styles.trackingContent}>
              <Text style={styles.trackingTitle}>Real-time GPS Tracking</Text>
              <Text style={styles.trackingDescription}>
                Track your delivery executive in real-time on the map
              </Text>
            </View>
          </View>
          
          <View style={styles.trackingFeature}>
            <Icon name="notifications" size={20} color="#4CAF50" />
            <View style={styles.trackingContent}>
              <Text style={styles.trackingTitle}>SMS & App Notifications</Text>
              <Text style={styles.trackingDescription}>
                Get updates at every stage of your delivery
              </Text>
            </View>
          </View>
          
          <View style={styles.trackingFeature}>
            <Icon name="phone" size={20} color="#4CAF50" />
            <View style={styles.trackingContent}>
              <Text style={styles.trackingTitle}>Direct Contact</Text>
              <Text style={styles.trackingDescription}>
                Contact your delivery executive directly if needed
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>6. DELIVERY INSTRUCTIONS</Text>
          <Text style={styles.paragraph}>
            To ensure smooth delivery:
          </Text>
          
          <View style={styles.instructionItem}>
            <Text style={styles.instructionNumber}>1</Text>
            <Text style={styles.instructionText}>
              Provide accurate address and contact information
            </Text>
          </View>
          
          <View style={styles.instructionItem}>
            <Text style={styles.instructionNumber}>2</Text>
            <Text style={styles.instructionText}>
              Be available during your chosen delivery slot
            </Text>
          </View>
          
          <View style={styles.instructionItem}>
            <Text style={styles.instructionNumber}>3</Text>
            <Text style={styles.instructionText}>
              Keep your phone accessible for delivery updates
            </Text>
          </View>
          
          <View style={styles.instructionItem}>
            <Text style={styles.instructionNumber}>4</Text>
            <Text style={styles.instructionText}>
              Provide gate codes or building access instructions if needed
            </Text>
          </View>

          <Text style={styles.sectionTitle}>7. MISSED DELIVERIES</Text>
          <Text style={styles.paragraph}>
            If you miss your delivery:
          </Text>
          
          <View style={styles.missedOption}>
            <Icon name="repeat" size={20} color="#4CAF50" />
            <Text style={styles.missedText}>Reschedule for next available slot</Text>
          </View>
          
          <View style={styles.missedOption}>
            <Icon name="store" size={20} color="#4CAF50" />
            <Text style={styles.missedText}>Pick up from nearest collection point</Text>
          </View>
          
          <View style={styles.missedOption}>
            <Icon name="refresh" size={20} color="#4CAF50" />
            <Text style={styles.missedText}>Full refund if unable to redeliver</Text>
          </View>

          <Text style={styles.sectionTitle}>8. CONTACT & SUPPORT</Text>
          <Text style={styles.paragraph}>
            For delivery-related inquiries:
          </Text>
          
          <TouchableOpacity style={styles.supportContact} onPress={openPhone}>
            <Icon name="phone" size={24} color="#4CAF50" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactType}>Delivery Hotline</Text>
              <Text style={styles.contactDetail}>+1-800-anndata (263282)</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.supportContact} onPress={openEmail}>
            <Icon name="email" size={24} color="#4CAF50" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactType}>Email Support</Text>
              <Text style={styles.contactDetail}>support@anndata.com</Text>
            </View>
          </TouchableOpacity>
          
          <View style={styles.supportContact}>
            <Icon name="access-time" size={24} color="#4CAF50" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactType}>Support Hours</Text>
              <Text style={styles.contactDetail}>6:00 AM - 10:00 PM Daily</Text>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.copyright}>© 2025 Anndata Dairy. All rights reserved.</Text>
            <Text style={styles.copyright}>Freshness Delivered Daily</Text>
          </View>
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
  lastUpdated: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    marginBottom: 24,
    fontStyle: 'italic',
  },
  heroSection: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#e3f2fd',
    borderRadius: 16,
    marginBottom: 24,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c3e50',
    marginTop: 12,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginTop: 24,
    marginBottom: 16,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a5568',
    marginBottom: 16,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#4a5568',
    marginLeft: 12,
  },
  deliverySlot: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  slotHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  slotTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginLeft: 8,
  },
  slotTime: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4CAF50',
    marginBottom: 8,
  },
  slotDescription: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 18,
  },
  freshnessPoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  pointIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  pointText: {
    fontSize: 14,
    color: '#4a5568',
    fontWeight: '500',
  },
  chargesTable: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  tableHeader: {
    flex: 1,
    padding: 12,
    fontSize: 14,
    fontWeight: '700',
    color: '#2c3e50',
    backgroundColor: '#f8f9fa',
    textAlign: 'center',
  },
  tableCell: {
    flex: 1,
    padding: 12,
    fontSize: 14,
    color: '#4a5568',
    textAlign: 'center',
  },
  highlightCell: {
    backgroundColor: '#e3f2fd',
    color: '#4CAF50',
    fontWeight: '600',
  },
  trackingFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  trackingContent: {
    flex: 1,
    marginLeft: 12,
  },
  trackingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  trackingDescription: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 18,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
  },
  instructionNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 20,
    fontSize: 12,
    fontWeight: '700',
    marginRight: 12,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 18,
    marginTop: 2,
  },
  missedOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  missedText: {
    fontSize: 14,
    color: '#4a5568',
    marginLeft: 12,
    fontWeight: '500',
  },
  supportContact: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: .3,
    borderColor: '#4CAF50',
    
  },
  contactInfo: {
    flex: 1,
    marginLeft: 12,
  },
  contactType: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 2,
  },
  contactDetail: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '600',
  },
  footer: {
    marginTop: 40,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    alignItems: 'center',
  },
  copyright: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    marginBottom: 4,
  },
});

export default DeliveryPolicy;