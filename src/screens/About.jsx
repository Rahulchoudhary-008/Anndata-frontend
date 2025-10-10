import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const About = ({ navigation }) => {
  const appInfo = {
    version: '1.0.0',
    build: '2025.01.001',
    lastUpdated: 'October 2025'
  };

  const openWebsite = () => {
    Linking.openURL('https://anndata.com');
  };

  const openSupportEmail = () => {
    Linking.openURL('mailto:support@anndata.com?subject=anndata App Support');
  };

  const openPhone = () => {
    Linking.openURL('tel:+18002638282');
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>About</Text>
            <Text style={styles.subtitle}>App version and information</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main}>
        <View style={styles.content}>
          <View style={styles.appInfoCard}>
            <View style={styles.appIcon}>
              <Text style={styles.appIconText}>🥛</Text>
            </View>
            <Text style={styles.appName}>Anndata</Text>
            <Text style={styles.appTagline}>Fresh Dairy Delivered Daily</Text>
            
            <View style={styles.versionInfo}>
              <Text style={styles.versionText}>Version {appInfo.version}</Text>
              <Text style={styles.buildText}>Build {appInfo.build}</Text>
            </View>

            <TouchableOpacity style={styles.websiteButton} onPress={openWebsite}>
              <Text style={styles.websiteButtonText}>Visit Our Website</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>App Information</Text>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Last Updated</Text>
            <Text style={styles.infoValue}>{appInfo.lastUpdated}</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Developer</Text>
            <Text style={styles.infoValue}>Anndata Dairy Team</Text>
          </View>
          
          <TouchableOpacity style={styles.infoItem} onPress={openSupportEmail}>
            <Text style={styles.infoLabel}>Support Email</Text>
            <View style={styles.emailContainer}>
              <Text style={styles.infoValue}>support@anndata.com</Text>
              <Icon name="email" size={16} color="#4CAF50" style={styles.emailIcon} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem} onPress={openPhone}>
            <Text style={styles.infoLabel}>Support Phone</Text>
            <View style={styles.emailContainer}>
              <Text style={styles.infoValue}>+1-800-anndata</Text>
              <Icon name="phone" size={16} color="#4CAF50" style={styles.emailIcon} />
            </View>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Legal & Policies</Text>
          
          <TouchableOpacity style={styles.linkItem} onPress={() => navigation.navigate('TermsOfService')}>
            <View style={styles.linkContent}>
              <Icon name="description" size={20} color="#4CAF50" style={styles.linkIcon} />
              <Text style={styles.linkText}>Terms of Service</Text>
            </View>
            <Icon name="chevron-right" size={18} color="#6c757d" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.linkItem} onPress={() => navigation.navigate('PrivacyPolicy')}>
            <View style={styles.linkContent}>
              <Icon name="security" size={20} color="#4CAF50" style={styles.linkIcon} />
              <Text style={styles.linkText}>Privacy Policy</Text>
            </View>
            <Icon name="chevron-right" size={18} color="#6c757d" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.linkItem} onPress={() => navigation.navigate('Licenses')}>
            <View style={styles.linkContent}>
              <Icon name="copyright" size={20} color="#4CAF50" style={styles.linkIcon} />
              <Text style={styles.linkText}>Licenses</Text>
            </View>
            <Icon name="chevron-right" size={18} color="#6c757d" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkItem} onPress={() => navigation.navigate('RefundPolicy')}>
            <View style={styles.linkContent}>
              <Icon name="assignment-return" size={20} color="#4CAF50" style={styles.linkIcon} />
              <Text style={styles.linkText}>Refund Policy</Text>
            </View>
            <Icon name="chevron-right" size={18} color="#6c757d" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkItem} onPress={() => navigation.navigate('DeliveryPolicy')}>
            <View style={styles.linkContent}>
              <Icon name="local-shipping" size={20} color="#4CAF50" style={styles.linkIcon} />
              <Text style={styles.linkText}>Delivery Policy</Text>
            </View>
            <Icon name="chevron-right" size={18} color="#6c757d" />
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.copyright}>© 2025 Anndata Dairy. All rights reserved.</Text>
            <Text style={styles.copyright}>Delivering Freshness Since 2025</Text>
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
  appInfoCard: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f8f9fa',
  },
  appIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  appIconText: {
    fontSize: 32,
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 4,
  },
  appTagline: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 16,
    textAlign: 'center',
  },
  versionInfo: {
    alignItems: 'center',
    marginBottom: 16,
  },
  versionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
  buildText: {
    fontSize: 12,
    color: '#6c757d',
  },
  websiteButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  websiteButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 16,
    marginTop: 8,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  infoLabel: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#6c757d',
  },
  emailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emailIcon: {
    marginLeft: 8,
  },
  linkItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  linkContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  linkIcon: {
    marginRight: 12,
  },
  linkText: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '500',
  },
  footer: {
    marginTop: 32,
    paddingTop: 16,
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

export default About;