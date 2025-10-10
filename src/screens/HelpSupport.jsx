import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const HelpSupport = ({ navigation }) => {
  const supportOptions = [
    {
      icon: 'help-outline',
      title: 'Order Help',
      description: 'Questions about dairy orders'
    },
    {
      icon: 'local-shipping',
      title: 'Delivery Issues',
      description: 'Problems with milk delivery'
    },
    {
      icon: 'chat',
      title: 'Live Chat',
      description: 'Chat with dairy experts'
    },
    {
      icon: 'phone',
      title: 'Call Support',
      description: '+1-800-anndata'
    }
  ];

  const openEmail = () => {
    Linking.openURL('mailto:support@anndata.com');
  };

  const openPhone = () => {
    Linking.openURL('tel:+180026382');
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Help & Support</Text>
            <Text style={styles.subtitle}>Anndata Dairy Customer Care</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Dairy Support</Text>
          
          <TouchableOpacity style={styles.optionCard} onPress={openEmail}>
            <View style={styles.optionIcon}>
              <Icon name="email" size={24} color="#4CAF50" />
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Email Support</Text>
              <Text style={styles.optionDescription}>support@anndata.com</Text>
            </View>
            <Icon name="chevron-right" size={20} color="#6c757d" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionCard} onPress={openPhone}>
            <View style={styles.optionIcon}>
              <Icon name="phone" size={24} color="#4CAF50" />
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Call Us</Text>
              <Text style={styles.optionDescription}>+1-800-anndata (263282)</Text>
            </View>
            <Icon name="chevron-right" size={20} color="#6c757d" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionCard}>
            <View style={styles.optionIcon}>
              <Icon name="chat" size={24} color="#4CAF50" />
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Live Chat</Text>
              <Text style={styles.optionDescription}>Chat with dairy experts</Text>
            </View>
            <Icon name="chevron-right" size={20} color="#6c757d" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionCard}>
            <View style={styles.optionIcon}>
              <Icon name="help-outline" size={24} color="#4CAF50" />
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>FAQs</Text>
              <Text style={styles.optionDescription}>Common dairy questions</Text>
            </View>
            <Icon name="chevron-right" size={20} color="#6c757d" />
          </TouchableOpacity>

          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>Dairy Support Hours</Text>
            <Text style={styles.infoText}>Monday - Friday: 6:00 AM - 8:00 PM</Text>
            <Text style={styles.infoText}>Saturday - Sunday: 7:00 AM - 6:00 PM</Text>
            <Text style={styles.infoNote}>*Fresh milk delivery questions available 24/7</Text>
          </View>

          <View style={styles.emergencySection}>
            <Text style={styles.emergencyTitle}>Product Quality Issues?</Text>
            <Text style={styles.emergencyText}>Report immediately if you have concerns about milk quality or freshness</Text>
            <TouchableOpacity style={styles.emergencyButton}>
              <Icon name="warning" size={20} color="#fff" />
              <Text style={styles.emergencyButtonText}>Report Quality Issue</Text>
            </TouchableOpacity>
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 20,
  },
  optionCard: {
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
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  optionDescription: {
    fontSize: 14,
    color: '#6c757d',
  },
  infoSection: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 4,
  },
  infoNote: {
    fontSize: 12,
    color: '#4CAF50',
    fontStyle: 'italic',
    marginTop: 8,
  },
  emergencySection: {
    backgroundColor: '#fff3cd',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#856404',
    marginBottom: 8,
  },
  emergencyText: {
    fontSize: 14,
    color: '#856404',
    marginBottom: 12,
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc3545',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  emergencyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default HelpSupport;