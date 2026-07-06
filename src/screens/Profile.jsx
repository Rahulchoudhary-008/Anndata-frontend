import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { useAuth } from '../context/AuthContext'

const Profile = ({ navigation }) => {
  const { user, logout, saveAuth } = useAuth()

  useEffect(() => {
    // Refresh user data (gets latest loyaltyPoints + orderStats)
    import('./Utils/auth').then(({ getMeApi }) => {
      getMeApi().then(res => saveAuth(null, res.data)).catch(() => {})
    })
  }, [])

  const menuItems = [
    {
      icon: "person-outline",
      title: "Personal Information",
      description: "Update your personal details",
      screen: "PersonalInfo"
    },
    {
      icon: "location-on",
      title: "Delivery Addresses",
      description: "Manage your delivery addresses",
      screen: "DeliveryAddresses"
    },
    {
      icon: "receipt-long",
      title: "Order History",
      description: "View your past orders",
      screen: "OrderHistory"
    },
    {
      icon: "card-giftcard",
      title: "Loyalty Program",
      description: "Check your rewards and points",
      screen: "LoyaltyProgram"
    },
    {
      icon: "notifications",
      title: "Notifications",
      description: "Manage your notification preferences",
      screen: "Notifications"
    },
    {
      icon: "security",
      title: "Privacy & Security",
      description: "Control your privacy settings",
      screen: "PrivacySecurity"
    },
    {
      icon: "chat",
      title: "Chat with Us",
      description: "Instant answers from our assistant",
      screen: "Chatbot"
    },
    {
      icon: "help-outline",
      title: "Help & Support",
      description: "Get help with your account",
      screen: "HelpSupport"
    },
    {
      icon: "info-outline",
      title: "About",
      description: "App version and information",
      screen: "About"
    }
  ]

  const MenuItem = ({ item, isLast }) => (
    <TouchableOpacity
      style={[styles.menuItem, isLast && styles.lastMenuItem]}
      onPress={() => navigation.navigate(item.screen)}
    >
      <View style={styles.menuIcon}>
        <Icon name={item.icon} size={24} color="#4CAF50" />
      </View>
      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>{item.title}</Text>
        <Text style={styles.menuDescription}>{item.description}</Text>
      </View>
      <Icon name="chevron-right" size={20} color="#6c757d" />
    </TouchableOpacity>
  )

  const handleEditProfile = () => {
    navigation.navigate('PersonalInfo')
  }

  const handleViewRewards = () => {
    navigation.navigate('LoyaltyProgram')
  }

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout()
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] })
        },
      },
    ])
  }



  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#4CAF50', '#4CAF50']}
        style={styles.header}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Profile</Text>
            <Text style={styles.subtitle}>Manage your account</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={['#4CAF50', '#4CAF50']}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>
                {user?.name?.split(' ').map(n => n[0]).join('')}
              </Text>
            </LinearGradient>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
            <Text style={styles.userPhone}>{user?.phone}</Text>
          </View>
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Icon name="edit" size={18} color="#4CAF50" />
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Loyalty Points */}
        <View style={styles.loyaltyCard}>
          <View style={styles.loyaltyHeader}>
            <Icon name="card-giftcard" size={24} color="#4CAF50" />
            <Text style={styles.loyaltyTitle}>Loyalty Points</Text>
          </View>
          <View style={styles.pointsContainer}>
            <Text style={styles.pointsCount}>{user?.loyaltyPoints ?? 0}</Text>
            <Text style={styles.pointsLabel}>Points</Text>
          </View>
          <Text style={styles.loyaltyText}>
            Earn 10 pts per order + 1 pt per ₹10 spent. Redeem for rewards!
          </Text>
          <TouchableOpacity style={styles.rewardsButton} onPress={handleViewRewards}>
            <Text style={styles.rewardsButtonText}>View Rewards</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{user?.orderStats?.totalOrders ?? 0}</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{user?.orderStats?.deliveredOrders ?? 0}</Text>
            <Text style={styles.statLabel}>Delivered</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{user?.orderStats?.monthOrders ?? 0}</Text>
            <Text style={styles.statLabel}>This Month</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>Account Settings</Text>
          <View style={styles.menuList}>
            {menuItems.map((item, index) => (
              <MenuItem
                key={index}
                item={item}
                isLast={index === menuItems.length - 1}
              />
            ))}
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="logout" size={20} color="#dc3545" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingTop: 10,
    paddingBottom: 20,
  },
  safeArea: {
    width: "100%",
  },
  headerContent: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#fff",
  },
  subtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
    marginTop: 4,
  },
  main: {
    flex: 1,
    backgroundColor: "#fff",
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#f8f9fa',
  },
  avatarContainer: {
    marginRight: 15,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
    paddingRight: 10,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 2,
    flexWrap: 'wrap',
  },
  userEmail: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 2,
    flexWrap: 'wrap',
  },
  userPhone: {
    fontSize: 14,
    color: '#6c757d',
    flexWrap: 'wrap',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    marginLeft: 6,
  },
  editButtonText: {
    color: '#569a58ff',
    fontSize: 12,
    fontWeight: '600',
  },
  loyaltyCard: {
    backgroundColor: '#fff',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f8f9fa',
  },
  loyaltyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 8,
  },
  loyaltyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
  },
  pointsContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  pointsCount: {
    fontSize: 36,
    fontWeight: '800',
    color: '#4CAF50',
  },
  pointsLabel: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '600',
  },
  loyaltyText: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    marginBottom: 15,
    flexWrap: 'wrap',
  },
  rewardsButton: {
    backgroundColor: '#e3f2fd',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  rewardsButtonText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f8f9fa',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#4CAF50',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6c757d',
    fontWeight: '600',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#e9ecef',
  },
  menuSection: {
    marginBottom: 20,
  },
  menuSectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  menuList: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f8f9fa',
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  menuDescription: {
    fontSize: 12,
    color: '#6c757d',
    flexWrap: 'wrap',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dc3545',
    gap: 8,
  },
  logoutText: {
    color: '#dc3545',
    fontSize: 16,
    fontWeight: '600',
  },
})