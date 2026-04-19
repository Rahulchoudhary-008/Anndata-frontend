import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Licenses = ({ navigation }) => {
  const openLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Licenses</Text>
            <Text style={styles.subtitle}>Open Source Acknowledgments</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.lastUpdated}>Last Updated: January 2024</Text>
          
          <Text style={styles.sectionTitle}>Open Source Libraries</Text>
          <Text style={styles.paragraph}>
            Anndata Dairy App is built using several open source libraries. 
            We acknowledge and thank the developers of these projects.
          </Text>

          <View style={styles.licenseCard}>
            <Text style={styles.licenseTitle}>React Native</Text>
            <Text style={styles.licenseDescription}>
              A framework for building native apps using React
            </Text>
            <Text style={styles.licenseType}>MIT License</Text>
            <TouchableOpacity onPress={() => openLink('https://github.com/facebook/react-native')}>
              <Text style={styles.licenseLink}>View on GitHub</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.licenseCard}>
            <Text style={styles.licenseTitle}>React Navigation</Text>
            <Text style={styles.licenseDescription}>
              Routing and navigation for React Native apps
            </Text>
            <Text style={styles.licenseType}>MIT License</Text>
            <TouchableOpacity onPress={() => openLink('https://github.com/react-navigation/react-navigation')}>
              <Text style={styles.licenseLink}>View on GitHub</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.licenseCard}>
            <Text style={styles.licenseTitle}>React Native Vector Icons</Text>
            <Text style={styles.licenseDescription}>
              Customizable Icons for React Native with support for NavBar/TabBar
            </Text>
            <Text style={styles.licenseType}>MIT License</Text>
            <TouchableOpacity onPress={() => openLink('https://github.com/oblador/react-native-vector-icons')}>
              <Text style={styles.licenseLink}>View on GitHub</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.licenseCard}>
            <Text style={styles.licenseTitle}>React Native Linear Gradient</Text>
            <Text style={styles.licenseDescription}>
              A <Text>LinearGradient</Text> component for React Native
            </Text>
            <Text style={styles.licenseType}>MIT License</Text>
            <TouchableOpacity onPress={() => openLink('https://github.com/react-native-linear-gradient/react-native-linear-gradient')}>
              <Text style={styles.licenseLink}>View on GitHub</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.licenseCard}>
            <Text style={styles.licenseTitle}>React Native Safe Area Context</Text>
            <Text style={styles.licenseDescription}>
              A flexible way to handle safe area insets in React Native
            </Text>
            <Text style={styles.licenseType}>MIT License</Text>
            <TouchableOpacity onPress={() => openLink('https://github.com/th3rdwave/react-native-safe-area-context')}>
              <Text style={styles.licenseLink}>View on GitHub</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Technology Partners</Text>
          <Text style={styles.paragraph}>
            Anndata Dairy partners with industry-leading technology providers 
            to ensure the best experience for our customers.
          </Text>

          <View style={styles.partnerCard}>
            <Text style={styles.partnerTitle}>Payment Processing</Text>
            <Text style={styles.partnerDescription}>
              Secure payment gateway integration for safe and reliable transactions
            </Text>
          </View>

          <View style={styles.partnerCard}>
            <Text style={styles.partnerTitle}>Cloud Infrastructure</Text>
            <Text style={styles.partnerDescription}>
              Scalable and secure cloud services for data storage and processing
            </Text>
          </View>

          <View style={styles.partnerCard}>
            <Text style={styles.partnerTitle}>Delivery Tracking</Text>
            <Text style={styles.partnerDescription}>
              Real-time GPS tracking for accurate delivery estimates
            </Text>
          </View>

          <View style={styles.partnerCard}>
            <Text style={styles.partnerTitle}>Quality Assurance</Text>
            <Text style={styles.partnerDescription}>
              Advanced quality control systems for dairy products
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Dairy Certifications</Text>
          <Text style={styles.paragraph}>
            All Anndata Dairy products meet the highest quality standards and 
            are certified by relevant food safety authorities.
          </Text>

          <View style={styles.certificationCard}>
            <Text style={styles.certificationTitle}>Food Safety Certified</Text>
            <Text style={styles.certificationDescription}>
              Meets all food safety and handling requirements
            </Text>
          </View>

          <View style={styles.certificationCard}>
            <Text style={styles.certificationTitle}>Quality Standards</Text>
            <Text style={styles.certificationDescription}>
              Adheres to international dairy quality standards
            </Text>
          </View>

          <View style={styles.certificationCard}>
            <Text style={styles.certificationTitle}>Freshness Guaranteed</Text>
            <Text style={styles.certificationDescription}>
              Daily freshness checks and quality control
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Copyright Notice</Text>
          <Text style={styles.paragraph}>
            © 2025 Anndata Dairy. All rights reserved.{'\n\n'}
            The Anndata Dairy name, logo, and all related trademarks are 
            the property of Anndata Dairy. Unauthorized use is prohibited.
          </Text>

          <Text style={styles.paragraph}>
            All dairy products meet quality standards and regulatory requirements. 
            Product images are for illustrative purposes only.
          </Text>

          <View style={styles.footer}>
            <Text style={styles.copyright}>© 2025 Anndata Dairy. All rights reserved.</Text>
            <Text style={styles.copyright}>Delivering Freshness Since 2024</Text>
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
    marginTop: 24,
    marginBottom: 16,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a5568',
    marginBottom: 16,
  },
  licenseCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  licenseTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 4,
  },
  licenseDescription: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
    lineHeight: 18,
  },
  licenseType: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
    marginBottom: 8,
  },
  licenseLink: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  partnerCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  partnerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  partnerDescription: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 18,
  },
  certificationCard: {
    backgroundColor: '#e3f2fd',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#bbdefb',
  },
  certificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1565c0',
    marginBottom: 4,
  },
  certificationDescription: {
    fontSize: 14,
    color: '#1976d2',
    lineHeight: 18,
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

export default Licenses;