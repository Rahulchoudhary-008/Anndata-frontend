import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const TermsOfService = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Terms of Service</Text>
            <Text style={styles.subtitle}>Anndata Dairy Terms and Conditions</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.lastUpdated}>Last Updated: October 2025</Text>
          
          <Text style={styles.sectionTitle}>1. ACCEPTANCE OF TERMS</Text>
          <Text style={styles.paragraph}>
            Welcome to Anndata Dairy! By accessing or using our mobile application, 
            you agree to be bound by these Terms of Service and our Privacy Policy.
          </Text>

          <Text style={styles.sectionTitle}>2. DAIRY PRODUCT ORDERS</Text>
          <Text style={styles.paragraph}>
            • All dairy products are subject to availability{'\n'}
            • Freshness guaranteed on delivery{'\n'}
            • Orders can be modified up to 2 hours before delivery{'\n'}
            • Minimum order value may apply{'\n'}
            • We reserve the right to limit quantities
          </Text>

          <Text style={styles.sectionTitle}>3. DELIVERY TERMS</Text>
          <Text style={styles.paragraph}>
            • Delivery slots are subject to availability{'\n'}
            • We deliver fresh dairy products daily{'\n'}
            • Contact us immediately for delivery issues{'\n'}
            • Signature may be required for delivery{'\n'}
            • We are not responsible for missed deliveries due to incorrect addresses
          </Text>

          <Text style={styles.sectionTitle}>4. PAYMENTS AND BILLING</Text>
          <Text style={styles.paragraph}>
            • Secure payment processing{'\n'}
            • Multiple payment methods accepted{'\n'}
            • Refunds processed within 5-7 business days{'\n'}
            • Prices subject to change without notice{'\n'}
            • Taxes included where applicable
          </Text>

          <Text style={styles.sectionTitle}>5. ACCOUNT RESPONSIBILITIES</Text>
          <Text style={styles.paragraph}>
            • Keep your account information updated{'\n'}
            • Notify us of any unauthorized use{'\n'}
            • You are responsible for all activities under your account{'\n'}
            • Maintain the confidentiality of your password
          </Text>

          <Text style={styles.sectionTitle}>6. PRODUCT QUALITY</Text>
          <Text style={styles.paragraph}>
            • All products meet quality standards{'\n'}
            • Report quality issues within 24 hours{'\n'}
            • Follow storage instructions provided{'\n'}
            • Check expiration dates upon delivery
          </Text>

          <Text style={styles.sectionTitle}>7. CANCELLATIONS AND REFUNDS</Text>
          <Text style={styles.paragraph}>
            • Cancel up to 2 hours before delivery for full refund{'\n'}
            • Partial refund for late cancellations{'\n'}
            • No refund after delivery has started{'\n'}
            • Quality issues refunded immediately
          </Text>

          <Text style={styles.sectionTitle}>8. INTELLECTUAL PROPERTY</Text>
          <Text style={styles.paragraph}>
            All content, trademarks, and data on this app are the property of 
            Anndata Dairy and are protected by intellectual property laws.
          </Text>

          <Text style={styles.sectionTitle}>9. LIMITATION OF LIABILITY</Text>
          <Text style={styles.paragraph}>
            Anndata Dairy shall not be liable for any indirect, incidental, 
            special, consequential, or punitive damages resulting from your 
            use of the app or services.
          </Text>

          <Text style={styles.sectionTitle}>10. GOVERNING LAW</Text>
          <Text style={styles.paragraph}>
            These terms shall be governed by the laws of [Your Country/State] 
            without regard to its conflict of law provisions.
          </Text>

          <Text style={styles.sectionTitle}>11. CHANGES TO TERMS</Text>
          <Text style={styles.paragraph}>
            We reserve the right to modify these terms at any time. 
            Continued use of the app constitutes acceptance of modified terms.
          </Text>

          <Text style={styles.sectionTitle}>12. CONTACT INFORMATION</Text>
          <Text style={styles.paragraph}>
            For questions about these Terms of Service, please contact:{'\n\n'}
            Email: legal@anndata.com{'\n'}
            Phone: +1-800-anndata{'\n'}
            Address: Booth No. 69,Huda Market Sec-52 Gurugram, Haryana 122002
          </Text>

          <View style={styles.footer}>
            <Text style={styles.copyright}>© 2025 Anndata Dairy. All rights reserved.</Text>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginTop: 20,
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a5568',
    marginBottom: 8,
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
  },
});

export default TermsOfService;