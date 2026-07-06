import React, { useState } from 'react'
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { SafeAreaView } from 'react-native-safe-area-context'
import api from './Utils/api'

const ResetPassword = ({ route, navigation }) => {
  const { email } = route.params
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleReset = async () => {
    if (!password || !confirm) { Alert.alert('Error', 'Please fill all fields'); return }
    if (password.length < 6) { Alert.alert('Error', 'Password must be at least 6 characters'); return }
    if (password !== confirm) { Alert.alert('Error', 'Passwords do not match'); return }
    setLoading(true)
    try {
      await api.post('/api/auth/reset-password', { email, password })
      Alert.alert('Password Updated!', 'Your password has been reset successfully.', [
        { text: 'Login', onPress: () => navigation.replace('Login') }
      ])
    } catch (err) {
      Alert.alert('Error', err?.response?.data?.message || 'Failed to reset password')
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
            <Text style={styles.heading}>New Password</Text>
            <Text style={styles.sub}>Set a strong password for your account</Text>
          </View>

          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Reset Password</Text>
            <Text style={styles.sheetSub}>Enter and confirm your new password</Text>

            <View style={styles.inputBox}>
              <Icon name="lock" size={18} color="#4CAF50" />
              <TextInput
                style={styles.input}
                placeholder="New Password"
                placeholderTextColor="#bbb"
                secureTextEntry={!showPass}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                <Icon name={showPass ? 'visibility' : 'visibility-off'} size={18} color="#bbb" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputBox}>
              <Icon name="lock-outline" size={18} color="#4CAF50" />
              <TextInput
                style={styles.input}
                placeholder="Confirm Password"
                placeholderTextColor="#bbb"
                secureTextEntry={!showConfirm}
                value={confirm}
                onChangeText={setConfirm}
              />
              <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                <Icon name={showConfirm ? 'visibility' : 'visibility-off'} size={18} color="#bbb" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.btn} onPress={handleReset} disabled={loading}>
              <LinearGradient colors={['#1B5E20', '#4CAF50']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.btnGrad}>
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : <Text style={styles.btnText}>Update Password</Text>
                }
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.backRow}>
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
    paddingHorizontal: 24,
  },
  iconRing: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 18, elevation: 6,
  },
  heading: { fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 6 },
  sub: { fontSize: 13, color: 'rgba(255,255,255,0.75)', textAlign: 'center' },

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
    marginBottom: 14, backgroundColor: '#fafafa',
  },
  input: { flex: 1, fontSize: 14, color: '#222', marginLeft: 10 },

  btn: { borderRadius: 14, overflow: 'hidden', marginTop: 4, marginBottom: 20 },
  btnGrad: { paddingVertical: 16, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '800' },

  backRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  backText: { fontSize: 13, color: '#4CAF50', fontWeight: '600' },
})

export default ResetPassword
