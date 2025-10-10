import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const PrivacyPolicy = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Privacy Policy</Text>
            <Text style={styles.subtitle}>How we protect your information</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.lastUpdated}>Last Updated: January 2024</Text>
          
          <Text style={styles.sectionTitle}>1. INFORMATION WE COLLECT</Text>
          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Personal Information:</Text>{'\n'}
            • Name, email address, phone number{'\n'}
            • Delivery addresses{'\n'}
            • Payment information (securely processed){'\n'}
            • Order history and preferences
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Usage Information:</Text>{'\n'}
            • App usage statistics{'\n'}
            • Device information{'\n'}
            • Location data (for delivery services){'\n'}
            • Customer service interactions
          </Text>

          <Text style={styles.sectionTitle}>2. HOW WE USE YOUR INFORMATION</Text>
          <Text style={styles.paragraph}>
            • Process your dairy orders and deliveries{'\n'}
            • Manage your account and preferences{'\n'}
            • Improve our services and app experience{'\n'}
            • Send important updates (order status, delivery times){'\n'}
            • Customer support and communication{'\n'}
            • Legal compliance and fraud prevention
          </Text>

          <Text style={styles.sectionTitle}>3. DATA SHARING AND DISCLOSURE</Text>
          <Text style={styles.paragraph}>
            <Text style={styles.bold}>We may share information with:</Text>{'\n'}
            • Delivery partners (necessary information only){'\n'}
            • Payment processors{'\n'}
            • Service providers (analytics, customer support){'\n'}
            • Legal authorities when required by law
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.bold}>We do NOT sell your personal information to third parties.</Text>
          </Text>

          <Text style={styles.sectionTitle}>4. DATA SECURITY</Text>
          <Text style={styles.paragraph}>
            • We implement industry-standard security measures{'\n'}
            • Secure payment processing{'\n'}
            • Regular security updates and monitoring{'\n'}
            • Limited access to personal data{'\n'}
            • Encryption of sensitive information
          </Text>

          <Text style={styles.sectionTitle}>5. YOUR RIGHTS</Text>
          <Text style={styles.paragraph}>
            • Access your personal data{'\n'}
            • Request data correction{'\n'}
            • Delete your account and data{'\n'}
            • Opt-out of marketing communications{'\n'}
            • Data portability{'\n'}
            • Withdraw consent
          </Text>

          <Text style={styles.sectionTitle}>6. COOKIES AND TRACKING</Text>
          <Text style={styles.paragraph}>
            We use cookies and similar technologies to:{'\n'}
            • Remember your preferences{'\n'}
            • Analyze app usage{'\n'}
            • Improve our services{'\n'}
            • Personalize your experience
          </Text>

          <Text style={styles.sectionTitle}>7. DATA RETENTION</Text>
          <Text style={styles.paragraph}>
            We retain your personal information only as long as necessary to:{'\n'}
            • Provide our services{'\n'}
            • Comply with legal obligations{'\n'}
            • Resolve disputes{'\n'}
            • Enforce our agreements
          </Text>

          <Text style={styles.sectionTitle}>8. CHILDREN'S PRIVACY</Text>
          <Text style={styles.paragraph}>
            Our services are not directed to individuals under 16. 
            We do not knowingly collect personal information from children under 16.
          </Text>

          <Text style={styles.sectionTitle}>9. INTERNATIONAL TRANSFERS</Text>
          <Text style={styles.paragraph}>
            Your information may be transferred to and processed in countries 
            other than your own. We ensure appropriate safeguards are in place.
          </Text>

          <Text style={styles.sectionTitle}>10. CHANGES TO THIS POLICY</Text>
          <Text style={styles.paragraph}>
            We may update this privacy policy from time to time. 
            We will notify you of any changes by posting the new policy on this page.
          </Text>

          <Text style={styles.sectionTitle}>11. CONTACT US</Text>
          <Text style={styles.paragraph}>
            For privacy concerns or questions:{'\n\n'}
            Email: privacy@anndata.com{'\n'}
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
    marginBottom: 16,
  },
  bold: {
    fontWeight: '600',
    color: '#2c3e50',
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

export default PrivacyPolicy;