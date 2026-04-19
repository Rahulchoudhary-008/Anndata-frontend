import React, { useState } from 'react'
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    StyleSheet
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

const ForgotPassword = ({ navigation }) => {
    const [email, setEmail] = useState('')

    const handleSend = async () => {
        if (!email) {
            Alert.alert('Error', 'Enter email')
            return
        }

        Alert.alert('Success', 'Reset link sent to email')
        const handleSend = async () => {
            try {
                await axios.post('/api/auth/forgot-password', { email })

                navigation.navigate('OtpScreen', { email })

            } catch (err) {
                Alert.alert('Error', 'Failed to send OTP')
            }
        }
    }

    return (
        <View style={styles.container}>

            {/* 🔥 Header */}
            <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
                <Text style={styles.title}>Forgot Password</Text>
                <Text style={styles.subtitle}>Reset your account password</Text>
            </LinearGradient>

            {/* 🔥 Content */}
            <View style={styles.content}>

                <Text style={styles.label}>Email Address</Text>

                <TextInput
                    placeholder="Enter your email"
                    placeholderTextColor="#999"
                    value={email}
                    onChangeText={setEmail}
                    style={styles.input}
                    autoCapitalize="none"
                />

                {/* 🔥 Button */}
                <TouchableOpacity style={styles.button} onPress={handleSend}>
                    <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.buttonGradient}>
                        <Text style={styles.buttonText}>Send Reset Link</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* 🔥 Back */}
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backText}>Back to Login</Text>
                </TouchableOpacity>

            </View>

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
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },

    title: {
        fontSize: 26,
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
        marginTop: 20,
    },

    label: {
        fontSize: 14,
        color: '#333',
        marginBottom: 8,
    },

    input: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        borderWidth: 1,
        borderColor: '#ddd',
        fontSize: 16,
    },

    button: {
        marginTop: 25,
        borderRadius: 10,
        overflow: 'hidden',
    },

    buttonGradient: {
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

export default ForgotPassword