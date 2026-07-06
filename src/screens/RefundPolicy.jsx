import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const RefundPolicy = ({ navigation }) => {
  const openEmail = () => {
    Linking.openURL('mailto:support@anndata.com?subject=Refund Request');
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
            <Text style={styles.title}>Refund Policy</Text>
            <Text style={styles.subtitle}>Our commitment to customer satisfaction</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.lastUpdated}>Last Updated: January 2024</Text>
          
          <View style={styles.importantNote}>
            <Icon name="warning" size={20} color="#856404" />
            <Text style={styles.importantNoteText}>
              Please report quality issues within 24 hours of delivery for immediate resolution
            </Text>
          </View>

          <Text style={styles.sectionTitle}>1. QUALITY ISSUES REFUND</Text>
          <Text style={styles.paragraph}>
            We stand behind the quality of our dairy products. If you receive 
            products that don't meet our freshness standards:
          </Text>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>1</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Report within 24 hours</Text> of delivery
            </Text>
          </View>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>2</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Photo evidence</Text> may be required for verification
            </Text>
          </View>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>3</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Full refund or replacement</Text> offered immediately
            </Text>
          </View>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>4</Text>
            <Text style={styles.pointText}>
              Refund processed within <Text style={styles.bold}>24-48 hours</Text>
            </Text>
          </View>

          <Text style={styles.sectionTitle}>2. DELIVERY ISSUES REFUND</Text>
          <Text style={styles.paragraph}>
            For problems related to delivery service:
          </Text>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>1</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Missed deliveries</Text> - Full refund
            </Text>
          </View>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>2</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Damaged products</Text> during delivery - Full refund + replacement
            </Text>
          </View>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>3</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Late deliveries</Text> beyond promised window - Partial refund
            </Text>
          </View>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>4</Text>
            <Text style={styles.pointText}>
              Contact support within <Text style={styles.bold}>2 hours</Text> of scheduled delivery time
            </Text>
          </View>

          <Text style={styles.sectionTitle}>3. ORDER CANCELLATIONS</Text>
          <Text style={styles.paragraph}>
            You can cancel your order under these conditions:
          </Text>
          
          <View style={styles.refundTier}>
            <Text style={styles.tierTitle}>Full Refund</Text>
            <Text style={styles.tierCondition}>Cancel up to 2 hours before delivery</Text>
            <Text style={styles.tierAmount}>100% refund</Text>
          </View>
          
          <View style={styles.refundTier}>
            <Text style={styles.tierTitle}>Partial Refund</Text>
            <Text style={styles.tierCondition}>Cancel within 2 hours of delivery</Text>
            <Text style={styles.tierAmount}>50% refund</Text>
          </View>
          
          <View style={styles.refundTier}>
            <Text style={styles.tierTitle}>No Refund</Text>
            <Text style={styles.tierCondition}>After delivery process has started</Text>
            <Text style={styles.tierAmount}>0% refund</Text>
          </View>

          <Text style={styles.sectionTitle}>4. WRONG ITEMS DELIVERED</Text>
          <Text style={styles.paragraph}>
            If you receive wrong items in your order:
          </Text>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>1</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Keep the products</Text> - we'll arrange pickup
            </Text>
          </View>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>2</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Full refund</Text> for wrong items
            </Text>
          </View>
          
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>3</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Correct items</Text> delivered at no extra charge
            </Text>
          </View>

          <Text style={styles.sectionTitle}>5. RETURN & EXCHANGE POLICY</Text>
          <Text style={styles.paragraph}>
            As a fresh dairy products company, we handle returns and exchanges as follows:
          </Text>

          <View style={styles.importantNote}>
            <Icon name="info" size={20} color="#856404" />
            <Text style={styles.importantNoteText}>
              Due to the perishable nature of dairy products, physical returns are not accepted. However, we offer free replacements for all quality issues.
            </Text>
          </View>

          <Text style={styles.subSectionTitle}>What Can Be Exchanged</Text>
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>✓</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Spoiled or sour products</Text> — free replacement delivered same day
            </Text>
          </View>
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>✓</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Damaged packaging</Text> — compromised seal or broken container
            </Text>
          </View>
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>✓</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Wrong product delivered</Text> — incorrect item or quantity
            </Text>
          </View>
          <View style={styles.policyPoint}>
            <Text style={styles.pointNumber}>✓</Text>
            <Text style={styles.pointText}>
              <Text style={styles.bold}>Short expiry</Text> — product expiring within 12 hours of delivery
            </Text>
          </View>

          <Text style={styles.subSectionTitle}>Exchange Process</Text>
          <View style={styles.processStep}>
            <Text style={styles.stepNumber}>1</Text>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Report Issue</Text>
              <Text style={styles.stepDescription}>Contact us within 24 hours via app chat or call</Text>
            </View>
          </View>
          <View style={styles.processStep}>
            <Text style={styles.stepNumber}>2</Text>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Share Photo</Text>
              <Text style={styles.stepDescription}>Send a photo of the defective product via WhatsApp or email</Text>
            </View>
          </View>
          <View style={styles.processStep}>
            <Text style={styles.stepNumber}>3</Text>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Confirmation</Text>
              <Text style={styles.stepDescription}>Our team verifies and confirms the exchange within 1 hour</Text>
            </View>
          </View>
          <View style={styles.processStep}>
            <Text style={styles.stepNumber}>4</Text>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Free Delivery</Text>
              <Text style={styles.stepDescription}>Replacement product delivered at no extra charge, same day</Text>
            </View>
          </View>

          <Text style={styles.subSectionTitle}>Not Eligible for Exchange</Text>
          <View style={styles.nonRefundableItem}>
            <Icon name="close" size={16} color="#dc3545" />
            <Text style={styles.nonRefundableText}>Products reported after 24 hours of delivery</Text>
          </View>
          <View style={styles.nonRefundableItem}>
            <Icon name="close" size={16} color="#dc3545" />
            <Text style={styles.nonRefundableText}>More than 50% of product already consumed</Text>
          </View>
          <View style={styles.nonRefundableItem}>
            <Icon name="close" size={16} color="#dc3545" />
            <Text style={styles.nonRefundableText}>Improper storage by customer after delivery</Text>
          </View>
          <View style={styles.nonRefundableItem}>
            <Icon name="close" size={16} color="#dc3545" />
            <Text style={styles.nonRefundableText}>Change of mind or taste preference</Text>
          </View>

          <Text style={styles.sectionTitle}>6. REFUND PROCESS</Text>

          <View style={styles.processStep}>
            <Text style={styles.stepNumber}>1</Text>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Request Refund</Text>
              <Text style={styles.stepDescription}>
                Contact support via app, email, or phone
              </Text>
            </View>
          </View>
          
          <View style={styles.processStep}>
            <Text style={styles.stepNumber}>2</Text>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Verification</Text>
              <Text style={styles.stepDescription}>
                Our team reviews your request (usually within 2 hours)
              </Text>
            </View>
          </View>
          
          <View style={styles.processStep}>
            <Text style={styles.stepNumber}>3</Text>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Approval</Text>
              <Text style={styles.stepDescription}>
                You receive confirmation of refund approval
              </Text>
            </View>
          </View>
          
          <View style={styles.processStep}>
            <Text style={styles.stepNumber}>4</Text>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Processing</Text>
              <Text style={styles.stepDescription}>
                Refund processed to original payment method
              </Text>
            </View>
          </View>
          
          <View style={styles.processStep}>
            <Text style={styles.stepNumber}>5</Text>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Completion</Text>
              <Text style={styles.stepDescription}>
                Refund appears in your account within 5-7 business days
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>7. NON-REFUNDABLE ITEMS</Text>
          <Text style={styles.paragraph}>
            The following are generally not eligible for refund:
          </Text>
          
          <View style={styles.nonRefundableItem}>
            <Icon name="close" size={16} color="#dc3545" />
            <Text style={styles.nonRefundableText}>Opened and consumed products</Text>
          </View>
          
          <View style={styles.nonRefundableItem}>
            <Icon name="close" size={16} color="#dc3545" />
            <Text style={styles.nonRefundableText}>Products not stored properly after delivery</Text>
          </View>
          
          <View style={styles.nonRefundableItem}>
            <Icon name="close" size={16} color="#dc3545" />
            <Text style={styles.nonRefundableText}>Change of mind after delivery</Text>
          </View>
          
          <View style={styles.nonRefundableItem}>
            <Icon name="close" size={16} color="#dc3545" />
            <Text style={styles.nonRefundableText}>Products ordered by mistake</Text>
          </View>

          <Text style={styles.sectionTitle}>8. CONTACT FOR REFUNDS</Text>
          <Text style={styles.paragraph}>
            For refund requests or questions about this policy:
          </Text>
          
          <TouchableOpacity style={styles.contactMethod} onPress={openEmail}>
            <Icon name="email" size={20} color="#4CAF50" />
            <Text style={styles.contactText}>support@anndata.com</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.contactMethod} onPress={openPhone}>
            <Icon name="phone" size={20} color="#4CAF50" />
            <Text style={styles.contactText}>+1-800-anndata (263282)</Text>
          </TouchableOpacity>
          
          <View style={styles.contactMethod}>
            <Icon name="access-time" size={20} color="#4CAF50" />
            <Text style={styles.contactText}>Support Hours: 6 AM - 10 PM Daily</Text>
          </View>

          <View style={styles.footer}>
            <Text style={styles.copyright}>© 2025 Anndata Dairy. All rights reserved.</Text>
            <Text style={styles.copyright}>Your satisfaction is our priority</Text>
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
  importantNote: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff3cd',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  importantNoteText: {
    fontSize: 14,
    color: '#856404',
    marginLeft: 12,
    flex: 1,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginTop: 24,
    marginBottom: 16,
  },
  subSectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2c3e50',
    marginTop: 16,
    marginBottom: 10,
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
  policyPoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
  },
  pointNumber: {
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
    marginTop: 2,
  },
  pointText: {
    flex: 1,
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 18,
  },
  refundTier: {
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
  tierTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 4,
  },
  tierCondition: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
  },
  tierAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#4CAF50',
  },
  processStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#4CAF50',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 26,
    fontSize: 14,
    fontWeight: '700',
    marginRight: 16,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 18,
  },
  nonRefundableItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    padding: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
  },
  nonRefundableText: {
    fontSize: 14,
    color: '#6c757d',
    marginLeft: 8,
    textDecorationLine: 'line-through',
  },
  contactMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fdfdfdff',
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: .3,
    borderColor: '#4CAF50',
  },
  contactText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
    marginLeft: 12,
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

export default RefundPolicy;