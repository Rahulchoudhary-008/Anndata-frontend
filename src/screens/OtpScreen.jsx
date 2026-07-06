import React, { useState, useRef } from 'react'
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { SafeAreaView } from 'react-native-safe-area-context'
import api from './Utils/api'

const OtpScreen = ({ route, navigation }) => {
  const { email } = route.params
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)

  const handleVerify = async () => {
    if (otp.length < 6) { Alert.alert('Error', 'Enter the 6-digit OTP'); return }
    setLoading(true)
    try {
      await api.post('/api/auth/verify-otp', { email, otp })
      navigation.navigate('ResetPassword', { email })
    } catch (err) {
      Alert.alert('Invalid OTP', err?.response?.data?.message || 'OTP is incorrect or expired')
    } finally { setLoading(false) }
  }

  const handleResend = async () => {
    setResending(true)
    try {
      await api.post('/api/auth/forgot-password', { email })
      Alert.alert('OTP Sent', 'A new OTP has been sent to your email')
      setOtp('')
    } catch (err) {
      Alert.alert('Error', 'Could not resend OTP')
    } finally { setResending(false) }
  }

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient colors={['#1B5E20', '#2E7D32', '#43A047']} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

          {/* Top green area */}
          <View style={styles.topSection}>
            <View style={styles.iconRing}>
              <Icon name="mark-email-read" size={38} color="#4CAF50" />
            </View>
            <Text style={styles.heading}>Check your email</Text>
            <Text style={styles.sub}>We sent a 6-digit OTP to</Text>
            <Text style={styles.emailText}>{email}</Text>
          </View>

          {/* White sheet */}
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Enter OTP</Text>
            <Text style={styles.sheetSub}>Type the code from your email</Text>

            <TextInput
              style={styles.otpInput}
              placeholder="• • • • • •"
              placeholderTextColor="#ccc"
              value={otp}
              onChangeText={t => setOtp(t.replace(/[^0-9]/g, '').slice(0, 6))}
              keyboardType="number-pad"
              maxLength={6}
              textAlign="center"
            />

            <TouchableOpacity style={styles.btn} onPress={handleVerify} disabled={loading}>
              <LinearGradient colors={['#1B5E20', '#4CAF50']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.btnGrad}>
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : <Text style={styles.btnText}>Verify OTP</Text>
                }
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.resendRow}>
              <Text style={styles.resendLabel}>Didn't receive it? </Text>
              <TouchableOpacity onPress={handleResend} disabled={resending}>
                {resending
                  ? <ActivityIndicator size="small" color="#4CAF50" />
                  : <Text style={styles.resendLink}>Resend OTP</Text>
                }
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backRow}>
              <Icon name="arrow-back" size={16} color="#4CAF50" />
              <Text style={styles.backText}>Back</Text>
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
    paddingTop: 32,
    paddingBottom: 36,
    paddingHorizontal: 24,
  },
  iconRing: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 18, elevation: 6,
  },
  heading: { fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 6 },
  sub: { fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  emailText: { fontSize: 14, fontWeight: '700', color: '#fff', marginTop: 4 },

  sheet: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 32, borderTopRightRadius: 32,
    paddingHorizontal: 24, paddingTop: 32,
  },
  sheetTitle: { fontSize: 22, fontWeight: '800', color: '#1a1a2e', marginBottom: 4 },
  sheetSub: { fontSize: 13, color: '#aaa', marginBottom: 28 },

  otpInput: {
    borderWidth: 2, borderColor: '#4CAF50', borderRadius: 14,
    paddingVertical: 16, fontSize: 28, fontWeight: '800',
    color: '#1a1a2e', letterSpacing: 12, marginBottom: 24,
    backgroundColor: '#f9fafb',
  },
  btn: { borderRadius: 14, overflow: 'hidden', marginBottom: 20 },
  btnGrad: { paddingVertical: 16, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '800' },

  resendRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  resendLabel: { fontSize: 13, color: '#aaa' },
  resendLink: { fontSize: 13, color: '#4CAF50', fontWeight: '700' },

  backRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  backText: { fontSize: 13, color: '#4CAF50', fontWeight: '600' },
})

export default OtpScreen
