import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const PrivacySecurity = ({ navigation }) => {
  const [settings, setSettings] = useState({
    twoFactorAuth: true,
    biometricLogin: false,
    activityTracking: true,
    dataSharing: false,
    personalizedAds: false
  });

  const toggleSwitch = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const SecurityItem = ({ icon, title, description, value, onValueChange, hasSwitch = true }) => (
    <View style={styles.securityItem}>
      <View style={styles.securityIcon}>
        <Icon name={icon} size={24} color="#4CAF50" />
      </View>
      <View style={styles.securityContent}>
        <Text style={styles.securityTitle}>{title}</Text>
        <Text style={styles.securityDescription}>{description}</Text>
      </View>
      {hasSwitch ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#e9ecef', true: '#4CAF50' }}
          thumbColor={value ? '#fff' : '#f4f3f4'}
        />
      ) : (
        <Icon name="chevron-right" size={20} color="#6c757d" />
      )}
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
            <Text style={styles.title}>Privacy & Security</Text>
            <Text style={styles.subtitle}>Control your privacy settings</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Security</Text>
          
          <SecurityItem
            icon="lock"
            title="Two-Factor Authentication"
            description="Add an extra layer of security to your account"
            value={settings.twoFactorAuth}
            onValueChange={() => toggleSwitch('twoFactorAuth')}
          />
          
          <SecurityItem
            icon="fingerprint"
            title="Biometric Login"
            description="Use fingerprint or face ID to log in"
            value={settings.biometricLogin}
            onValueChange={() => toggleSwitch('biometricLogin')}
          />

          <TouchableOpacity style={styles.securityItem}>
            <View style={styles.securityIcon}>
              <Icon name="vpn-key" size={24} color="#4CAF50" />
            </View>
            <View style={styles.securityContent}>
              <Text style={styles.securityTitle}>Change Password</Text>
              <Text style={styles.securityDescription}>Update your account password</Text>
            </View>
            <Icon name="chevron-right" size={20} color="#6c757d" />
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Privacy</Text>
          
          <SecurityItem
            icon="history"
            title="Activity Tracking"
            description="Allow us to track your activity for better recommendations"
            value={settings.activityTracking}
            onValueChange={() => toggleSwitch('activityTracking')}
          />
          
          <SecurityItem
            icon="share"
            title="Data Sharing"
            description="Share anonymous data to improve our services"
            value={settings.dataSharing}
            onValueChange={() => toggleSwitch('dataSharing')}
          />
          
          <SecurityItem
            icon="ads-click"
            title="Personalized Ads"
            description="Show ads based on your interests and activity"
            value={settings.personalizedAds}
            onValueChange={() => toggleSwitch('personalizedAds')}
          />

          <TouchableOpacity style={styles.securityItem}>
            <View style={styles.securityIcon}>
              <Icon name="delete" size={24} color="#dc3545" />
            </View>
            <View style={styles.securityContent}>
              <Text style={styles.securityTitle}>Delete Account</Text>
              <Text style={styles.securityDescription}>Permanently delete your account and data</Text>
            </View>
            <Icon name="chevron-right" size={20} color="#dc3545" />
          </TouchableOpacity>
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
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 16,
    marginTop: 8,
  },
  securityItem: {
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
  securityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  securityContent: {
    flex: 1,
  },
  securityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  securityDescription: {
    fontSize: 14,
    color: '#6c757d',
  },
});

export default PrivacySecurity;