import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TextInput,
  TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';
import api from './Utils/api';

const BOT_NAME = 'Andata Assistant';

// FAQ knowledge base
const FAQ = [
  {
    patterns: ['hello', 'hi', 'hey', 'hlo', 'hola', 'namaste'],
    answer: name => `Hello ${name || 'there'}! 👋 Welcome to Andata. I'm your dairy assistant. How can I help you today?\n\nYou can ask me about:\n• Orders & delivery\n• Products & availability\n• Returns & refunds\n• Loyalty points\n• Payments`,
  },
  {
    patterns: ['order', 'track', 'status', 'where is my order', 'order kahan hai'],
    answer: () => `To track your order:\n\n1. Go to **Profile** tab\n2. Tap **Order History**\n3. Tap any order to see its live status and timeline.\n\nOrder statuses:\n• Placed → Confirmed → Processing → Shipped → Delivered\n\nExpected delivery: 1–2 business days. 🚚`,
  },
  {
    patterns: ['cancel', 'cancellation', 'cancel order', 'order cancel'],
    answer: () => `You can cancel an order **only when its status is "Placed" or "Confirmed"**.\n\nTo cancel:\n1. Go to Profile → Order History\n2. Tap the order\n3. Scroll down and tap **Cancel Order**\n\nOnce shipped or out for delivery, cancellation is not possible. 🙏`,
  },
  {
    patterns: ['return', 'refund', 'money back', 'wapas', 'return policy'],
    answer: () => `Our return & refund policy:\n\n✅ Report damage/wrong item within **24 hours** of delivery\n✅ Fresh dairy products are not returnable unless damaged\n✅ Refunds processed within **3–5 business days**\n\nTo raise a complaint, contact support at:\n📧 support@andata.com\n📞 1800-XXX-XXXX (toll free)`,
  },
  {
    patterns: ['delivery', 'charge', 'delivery charge', 'shipping', 'delivery fee'],
    answer: () => `🚴 Delivery details:\n\n• Standard delivery charge: **₹40**\n• Free delivery on orders above **₹500**\n• Delivery time: **Same day** (before 6 PM) or **next morning**\n• We deliver 7 days a week, including Sundays! 🎉`,
  },
  {
    patterns: ['payment', 'pay', 'upi', 'razorpay', 'cod', 'cash on delivery', 'online payment'],
    answer: () => `💳 We accept the following payment methods:\n\n• **Cash on Delivery (COD)** — Pay when you receive\n• **Razorpay** — UPI, Credit/Debit Card, Net Banking\n\nAll online payments are 100% secure and encrypted. 🔒`,
  },
  {
    patterns: ['coupon', 'discount', 'promo', 'offer', 'code', 'coupon code'],
    answer: () => `🎟️ To apply a coupon:\n\n1. Add items to your cart\n2. Go to Cart screen\n3. Enter the coupon code in the **Apply Coupon** box\n4. Tap **Apply**\n\nCoupons are created by the admin and have specific expiry dates and minimum order requirements. Keep an eye on our offers! 🛍️`,
  },
  {
    patterns: ['loyalty', 'points', 'reward', 'rewards', 'earn points'],
    answer: () => `⭐ Loyalty Program:\n\n• Earn **10 points** for every order placed\n• Earn **1 point per ₹10** spent\n• Redeem points for rewards like free milk, cheese packs, and more!\n\nCheck your points in:\nProfile → Loyalty Program`,
  },
  {
    patterns: ['product', 'milk', 'curd', 'paneer', 'ghee', 'dairy', 'available', 'kya milega'],
    answer: () => `🥛 We offer a wide range of fresh dairy products:\n\n• **Milk** — Full cream, toned, double toned\n• **Curd** — Fresh & thick\n• **Paneer** — Soft homemade style\n• **Ghee** — Pure desi ghee\n• **Butter** — Salted & unsalted\n• **Cheese** — Sliced and block\n\nBrowse all products on the **Home** or **Search** screen!`,
  },
  {
    patterns: ['address', 'change address', 'delivery address', 'add address', 'saved address'],
    answer: () => `📍 Managing your delivery addresses:\n\n• Go to **Profile → Delivery Addresses**\n• Add, edit or delete addresses\n• During checkout, select from your saved addresses or enter a new one\n\nTip: Save your home address for faster checkout! 🏠`,
  },
  {
    patterns: ['account', 'login', 'signup', 'password', 'forgot password'],
    answer: () => `🔐 Account help:\n\n• **Forgot password?** Tap "Forgot Password" on the login screen — an OTP will be sent to your email\n• **Change password?** Profile → Privacy & Security → Change Password\n• **Update profile?** Profile → Personal Information\n\nFor account issues, email us at:\n📧 support@andata.com`,
  },
  {
    patterns: ['contact', 'support', 'help', 'customer care', 'phone number', 'email'],
    answer: () => `📞 Customer Support:\n\n• **Email:** support@andata.com\n• **Phone:** 1800-XXX-XXXX (Mon–Sat, 9 AM – 7 PM)\n• **WhatsApp:** +91 98765 43210\n\nYou can also visit Profile → Help & Support for more options. 😊`,
  },
  {
    patterns: ['thank', 'thanks', 'shukriya', 'dhanyawad', 'ok', 'okay', 'alright'],
    answer: () => `You're welcome! 😊 Is there anything else I can help you with?\n\nHappy shopping at Andata! 🥛🧀`,
  },
  {
    patterns: ['bye', 'goodbye', 'alvida', 'see you', 'band karo'],
    answer: () => `Goodbye! 👋 Have a great day!\n\nDon't forget to check out our fresh dairy products. Come back soon! 🥛`,
  },
];

const QUICK_REPLIES = [
  'Track my order',
  'Delivery charges',
  'Return policy',
  'Payment options',
  'Loyalty points',
  'Contact support',
];

const getBotResponse = (input, userName) => {
  const msg = input.toLowerCase().trim();
  for (const faq of FAQ) {
    if (faq.patterns.some(p => msg.includes(p))) {
      return faq.answer(userName);
    }
  }
  return `I'm sorry, I didn't quite understand that. 🤔\n\nYou can ask me about:\n• Order tracking\n• Delivery & charges\n• Returns & refunds\n• Products\n• Payments & coupons\n• Loyalty points\n\nOr type **contact** to reach our support team.`;
};

const Chatbot = ({ navigation }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 1, from: 'bot',
      text: `Hello ${user?.name?.split(' ')[0] || 'there'}! 👋 I'm your Andata dairy assistant.\n\nHow can I help you today?`,
    }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef();

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages, typing]);

  const sendMessage = async (text) => {
    const msg = (text || input).trim();
    if (!msg) return;
    setInput('');

    const userMsg = { id: Date.now(), from: 'user', text: msg };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setTyping(true);

    try {
      const history = newMessages.slice(-6).map(m => ({ role: m.from, text: m.text }));
      const res = await api.post('/api/ai/chat', { message: msg, history });
      // Use AI reply only if backend returned one; fallback to local FAQ otherwise
      const reply = (res.data.reply && !res.data.fallback)
        ? res.data.reply
        : getBotResponse(msg, user?.name?.split(' ')[0]);
      setMessages(prev => [...prev, { id: Date.now() + 1, from: 'bot', text: reply }]);
    } catch {
      const reply = getBotResponse(msg, user?.name?.split(' ')[0]);
      setMessages(prev => [...prev, { id: Date.now() + 1, from: 'bot', text: reply }]);
    } finally {
      setTyping(false);
    }
  };

  const renderMessage = (msg) => {
    const isBot = msg.from === 'bot';
    // Render **bold** markdown
    const parts = msg.text.split(/\*\*(.*?)\*\*/g);
    return (
      <View key={msg.id} style={[styles.msgRow, isBot ? styles.msgRowBot : styles.msgRowUser]}>
        {isBot && (
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>🧀</Text>
          </View>
        )}
        <View style={[styles.bubble, isBot ? styles.bubbleBot : styles.bubbleUser]}>
          <Text style={isBot ? styles.bubbleTextBot : styles.bubbleTextUser}>
            {parts.map((part, i) =>
              i % 2 === 1
                ? <Text key={i} style={{ fontWeight: '700' }}>{part}</Text>
                : part
            )}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{BOT_NAME}</Text>
          <View style={styles.onlineRow}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>Online</Text>
          </View>
        </View>
        <View style={styles.headerIcon}>
          <Text style={{ fontSize: 28 }}>🧀</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          style={styles.messageList}
          contentContainerStyle={styles.messageContent}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map(renderMessage)}
          {typing && (
            <View style={[styles.msgRow, styles.msgRowBot]}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>🧀</Text>
              </View>
              <View style={[styles.bubble, styles.bubbleBot, styles.typingBubble]}>
                <Text style={styles.typingDots}>● ● ●</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Quick Replies */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickReplyScroll} contentContainerStyle={styles.quickReplyRow}>
          {QUICK_REPLIES.map(q => (
            <TouchableOpacity key={q} style={styles.quickReplyBtn} onPress={() => sendMessage(q)}>
              <Text style={styles.quickReplyText}>{q}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Input */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.textInput}
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
            placeholderTextColor="#aaa"
            onSubmitEditing={() => sendMessage()}
            returnKeyType="send"
            multiline
          />
          <TouchableOpacity style={styles.sendBtn} onPress={() => sendMessage()}>
            <Icon name="send" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#4CAF50', paddingHorizontal: 16, paddingVertical: 12,
    elevation: 4,
  },
  backBtn: { marginRight: 10 },
  headerInfo: { flex: 1 },
  headerName: { fontSize: 17, fontWeight: '700', color: '#fff' },
  onlineRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#a5d6a7', marginRight: 5 },
  onlineText: { fontSize: 12, color: 'rgba(255,255,255,0.85)' },
  headerIcon: { marginLeft: 8 },
  messageList: { flex: 1 },
  messageContent: { padding: 16, paddingBottom: 8 },
  msgRow: { flexDirection: 'row', marginBottom: 12, alignItems: 'flex-end' },
  msgRowBot: { justifyContent: 'flex-start' },
  msgRowUser: { justifyContent: 'flex-end' },
  avatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#e8f5e9', justifyContent: 'center',
    alignItems: 'center', marginRight: 8,
  },
  avatarText: { fontSize: 16 },
  bubble: {
    maxWidth: '78%', padding: 12, borderRadius: 18,
  },
  bubbleBot: {
    backgroundColor: '#fff', borderBottomLeftRadius: 4,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 3,
  },
  bubbleUser: { backgroundColor: '#4CAF50', borderBottomRightRadius: 4 },
  bubbleTextBot: { fontSize: 14, color: '#333', lineHeight: 20 },
  bubbleTextUser: { fontSize: 14, color: '#fff', lineHeight: 20 },
  typingBubble: { paddingVertical: 14 },
  typingDots: { fontSize: 12, color: '#999', letterSpacing: 4 },
  quickReplyScroll: { maxHeight: 48, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#eee' },
  quickReplyRow: { paddingHorizontal: 12, paddingVertical: 8, gap: 8 },
  quickReplyBtn: {
    backgroundColor: '#e8f5e9', borderRadius: 20, paddingHorizontal: 14,
    paddingVertical: 6, borderWidth: 1, borderColor: '#c8e6c9',
  },
  quickReplyText: { fontSize: 13, color: '#2e7d32', fontWeight: '600' },
  inputBar: {
    flexDirection: 'row', alignItems: 'flex-end',
    backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 10,
    borderTopWidth: 1, borderTopColor: '#eee',
  },
  textInput: {
    flex: 1, borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 24,
    paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, color: '#333',
    maxHeight: 100, backgroundColor: '#f9f9f9', marginRight: 8,
  },
  sendBtn: {
    backgroundColor: '#4CAF50', width: 44, height: 44,
    borderRadius: 22, justifyContent: 'center', alignItems: 'center',
  },
});

export default Chatbot;
