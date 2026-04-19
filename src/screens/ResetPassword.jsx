import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import axios from 'axios'
import {
  StyleSheet
} from 'react-native'

const ResetPassword = ({ route, navigation }) => {
  const { email } = route.params
  const [password, setPassword] = useState('')

  const handleReset = async () => {
    try {
      await axios.post('/api/auth/reset-password', {
        email,
        password
      })

      Alert.alert('Success', 'Password updated')
      navigation.replace('Login')

    } catch (err) {
      Alert.alert('Error', 'Failed to reset password')
    }
  }

  return (
    <View style={{ flex:1, justifyContent:'center', padding:20 }}>
      <Text>New Password</Text>

      <TextInput
        placeholder="Enter new password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth:1, padding:10, marginTop:20 }}
      />

      <TouchableOpacity onPress={handleReset}>
        <Text style={{ marginTop:20 }}>Reset Password</Text>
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
    fontSize: 16,
    marginBottom: 15,
  },

  button: {
    marginTop: 20,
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

  backText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#4CAF50',
    fontWeight: '600',
  },
})

export default ResetPassword