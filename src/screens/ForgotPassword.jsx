import React, { useState } from 'react'
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { SafeAreaView } from 'react-native-safe-area-context'
import api from './Utils/api'

const ForgotPassword = ({ navigation }) => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const isValidEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim())

  const handleSend = async () => {
    if (!email.trim()) { Alert.alert('Error', 'Please enter your email'); return }
    if (!isValidEmail(email)) { Alert.alert('Error', 'Enter a valid email address'); return }
    setLoading(true)
    try {
      await api.post('/api/auth/forgot-password', { email: email.trim() })
      Alert.alert('OTP Sent', 'Check your email for the OTP code')
      navigation.navigate('OtpScreen', { email: email.trim() })
    } catch (err) {
      Alert.alert('Error', err?.response?.data?.message || 'No account found with this email')
    } finally { setLoading(false) }
  }

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient colors={['#1B5E20', '#2E7D32', '#43A047']} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

          <View style={styles.topSection}>
            <View style={styles.iconRing}>
              <Icon name="lock-reset" size={38} color="#4CAF50" />
            </View>
            <Text style={styles.heading}>Forgot Password?</Text>
            <Text style={styles.sub}>Enter your email and we'll send you an OTP to reset your password</Text>
          </View>

          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Reset Password</Text>
            <Text style={styles.sheetSub}>We'll send a 6-digit OTP to your email</Text>

            <View style={styles.inputBox}>
              <Icon name="email" size={18} color="#4CAF50" />
              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="#bbb"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <TouchableOpacity style={styles.btn} onPress={handleSend} disabled={loading}>
              <LinearGradient colors={['#1B5E20', '#4CAF50']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.btnGrad}>
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : <Text style={styles.btnText}>Send OTP</Text>
                }
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backRow}>
              <Icon name="arrow-back" size={16} color="#4CAF50" />
              <Text style={styles.backText}>Back to Login</Text>
            </TouchableOpacity>
          </View>

        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  topSection: {
    alignItems: 'center',
    paddingTop: 36,
    paddingBottom: 40,
    paddingHorizontal: 32,
  },
  iconRing: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 18, elevation: 6,
  },
  heading: { fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 8 },
  sub: { fontSize: 13, color: 'rgba(255,255,255,0.75)', textAlign: 'center', lineHeight: 20 },

  sheet: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 32, borderTopRightRadius: 32,
    paddingHorizontal: 24, paddingTop: 32,
  },
  sheetTitle: { fontSize: 22, fontWeight: '800', color: '#1a1a2e', marginBottom: 4 },
  sheetSub: { fontSize: 13, color: '#aaa', marginBottom: 28 },

  inputBox: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderColor: '#ececec', borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 13,
    marginBottom: 20, backgroundColor: '#fafafa',
  },
  input: { flex: 1, fontSize: 14, color: '#222', marginLeft: 10 },

  btn: { borderRadius: 14, overflow: 'hidden', marginBottom: 20 },
  btnGrad: { paddingVertical: 16, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '800' },

  backRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  backText: { fontSize: 13, color: '#4CAF50', fontWeight: '600' },
})

export default ForgotPassword
