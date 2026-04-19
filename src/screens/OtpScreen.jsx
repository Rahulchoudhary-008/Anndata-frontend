import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import axios from 'axios'
import {
  StyleSheet
} from 'react-native'

const OtpScreen = ({ route, navigation }) => {
  const { email } = route.params
  const [otp, setOtp] = useState('')

  const handleVerify = async () => {
    try {
      await axios.post('/api/auth/verify-otp', {
        email,
        otp
      })

      navigation.navigate('ResetPassword', { email })

    } catch (err) {
      Alert.alert('Error', 'Invalid OTP')
    }
  }

  return (
    <View style={{ flex:1, justifyContent:'center', padding:20 }}>
      <Text>Enter OTP</Text>

      <TextInput
        placeholder="Enter OTP"
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
        style={{ borderWidth:1, padding:10, marginTop:20 }}
      />

      <TouchableOpacity onPress={handleVerify}>
        <Text style={{ marginTop:20 }}>Verify OTP</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  header: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    backgroundColor: '#4CAF50',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },

  subtitle: {
    fontSize: 14,
    color: '#e0e0e0',
    marginTop: 5,
  },

  content: {
    padding: 20,
    marginTop: 30,
  },

  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 18,
    textAlign: 'center',
    letterSpacing: 5,
  },

  button: {
    marginTop: 25,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#4CAF50',
    padding: 15,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resendText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#4CAF50',
    fontWeight: '600',
  },
})

export default OtpScreen