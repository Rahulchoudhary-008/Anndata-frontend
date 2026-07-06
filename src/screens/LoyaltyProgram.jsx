import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';

const LoyaltyProgram = ({ navigation }) => {
  const { user } = useAuth();
  const myPoints = user?.loyaltyPoints ?? 0;

  const rewards = [
    {
      points: 100,
      reward: 'Free Milk',
      description: 'Get 1L of fresh milk free'
    },
    {
      points: 250,
      reward: 'Cheese Pack',
      description: 'Free cheese selection pack'
    },
    {
      points: 500,
      reward: 'Dairy Basket',
      description: 'Curated dairy products basket'
    },
    {
      points: 1000,
      reward: 'VIP Dairy Club',
      description: 'Exclusive benefits and early access'
    }
  ];

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Dairy Rewards</Text>
            <Text style={styles.subtitle}>Earn points on dairy purchases</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main}>
        <View style={styles.content}>
          <View style={styles.pointsCard}>
            <Text style={styles.pointsLabel}>Your Dairy Points</Text>
            <Text style={styles.pointsCount}>{myPoints.toLocaleString()}</Text>
            <Text style={styles.pointsSubtitle}>Available for redemption</Text>
            <Text style={[styles.pointsSubtitle, { marginTop: 6, fontSize: 12 }]}>
              Earn 10 pts/order + 1 pt per ₹10 spent
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Dairy Rewards</Text>
          
          {rewards.map((reward, index) => (
            <View key={index} style={styles.rewardCard}>
              <View style={styles.rewardInfo}>
                <Text style={styles.rewardPoints}>{reward.points} pts</Text>
                <Text style={styles.rewardTitle}>{reward.reward}</Text>
                <Text style={styles.rewardDescription}>{reward.description}</Text>
              </View>
              <TouchableOpacity
                style={[
                  styles.redeemButton,
                  reward.points > myPoints && styles.redeemButtonDisabled
                ]}
                disabled={reward.points > myPoints}
                onPress={() => Alert.alert('Redeem Reward', `Redeem ${reward.points} pts for ${reward.reward}?\n\nContact our support to process this reward.`)}
              >
                <Text style={[
                  styles.redeemButtonText,
                  reward.points > myPoints && styles.redeemButtonTextDisabled
                ]}>
                  {reward.points > myPoints ? `Need ${reward.points - myPoints} more` : 'Redeem'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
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
  pointsCard: {
    backgroundColor: '#4CAF50',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  pointsLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  pointsCount: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '800',
    marginBottom: 4,
  },
  pointsSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 16,
  },
  rewardCard: {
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
  rewardInfo: {
    flex: 1,
  },
  rewardPoints: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 4,
  },
  rewardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 2,
  },
  rewardDescription: {
    fontSize: 14,
    color: '#6c757d',
  },
  redeemButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  redeemButtonDisabled: {
    backgroundColor: '#e9ecef',
  },
  redeemButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  redeemButtonTextDisabled: {
    color: '#6c757d',
  },
});

export default LoyaltyProgram;