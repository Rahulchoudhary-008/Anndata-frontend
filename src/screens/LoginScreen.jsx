import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginApi } from './Utils/auth';

const LoginScreen = ({ navigation }) => {
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  // 🔥 Google config
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '388196631924-ipuvk0p16talts1fa32tums6lbloe2p7.apps.googleusercontent.com'
    });
  }, []);

  // 🔥 Email login
  const handleLogin = async () => {
    if (!loginData.email || !loginData.password) {
      Alert.alert('Error', 'Please fill all fields')
      return
    }

    try {
      const res = await loginApi(loginData)

      console.log('LOGIN RESPONSE:', res.data)

      if (!res.data.token) {
        Alert.alert('Error', 'Token not received')
        return
      }

      // 🔥 SAVE CORRECT TOKEN
      await AsyncStorage.setItem('token', res.data.token)
      await AsyncStorage.setItem('user', JSON.stringify(res.data.user))

      const savedToken = await AsyncStorage.getItem('token')
      console.log('STORED TOKEN:', savedToken)

      navigation.reset({
        index: 0,
        routes: [{ name: 'MainTabs' }]
      })

    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        'Login failed'

      Alert.alert('Login Failed', message)
    }
  }

  // 🔥 Google login
  const handleGoogleLogin = async () => {
  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();

    console.log("FULL USER INFO:", userInfo);

    const googleUser = userInfo.data.user;
    const idToken = userInfo.data.idToken;

    console.log("GOOGLE USER:", googleUser);
    console.log("ID TOKEN:", idToken);

    // 🔥 backend call
    const res = await loginApi({
      email: googleUser.email,
      password: 'google_login'
    });

    await AsyncStorage.setItem('token', res.data.token);
    await AsyncStorage.setItem('user', JSON.stringify(res.data.user));

    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' }]
    });

  } catch (error) {
    console.log("FULL GOOGLE ERROR:", error);
    Alert.alert('Error', 'Google login failed');
  }
};

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#4CAF50', '#4CAF50']}
        style={styles.header}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Login</Text>
            <View style={styles.placeholder} />
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

        {/* 🔥 Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../ProjectFolder/assets/logo.png')}
            style={styles.logo}
          />

          <Text style={styles.welcomeText}>Welcome Back!</Text>
          <Text style={styles.subTitle}>Sign in to continue</Text>
        </View>

        <View style={styles.form}>

          {/* 🔥 Email */}
          <View style={styles.inputContainer}>
            <Icon name="email" size={20} color="#6c757d" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor="#6c757d"
              keyboardType="email-address"
              autoCapitalize="none"
              value={loginData.email}
              onChangeText={(text) => setLoginData({ ...loginData, email: text })}
            />
          </View>

          {/* 🔥 Password */}
          <View style={styles.inputContainer}>
            <Icon name="lock" size={20} color="#6c757d" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#6c757d"
              secureTextEntry={!showPassword}
              value={loginData.password}
              onChangeText={(text) => setLoginData({ ...loginData, password: text })}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Icon
                name={showPassword ? "visibility" : "visibility-off"}
                size={20}
                color="#6c757d"
              />
            </TouchableOpacity>
          </View>

          {/* 🔥 Forgot Password */}
          <TouchableOpacity
            style={styles.forgotPassword}
            onPress={() => navigation.navigate('ForgotPassword')}
          >
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* 🔥 Login Button */}
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <LinearGradient
              colors={['#4CAF50', '#4CAF50']}
              style={styles.loginButtonGradient}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* 🔥 Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* 🔥 Google Login */}
          <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
            <Text style={styles.googleText}>Continue with Google</Text>
          </TouchableOpacity>

          {/* 🔥 Signup */}
          <TouchableOpacity
            style={styles.signupButton}
            onPress={() => navigation.navigate('Signup')}
          >
            <Text style={styles.signupButtonText}>
              Don't have an account? <Text style={styles.signupLink}>Sign Up</Text>
            </Text>
          </TouchableOpacity>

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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subTitle: {
    fontSize: 16,
    color: '#6c757d',
  },
  form: {
    marginTop: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    color: '#2c3e50',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  loginButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
  },
  loginButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e9ecef',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#6c757d',
    fontWeight: '600',
  },
  signupButton: {
    alignItems: 'center',
    padding: 16,
  },
  signupButtonText: {
    color: '#6c757d',
    fontSize: 16,
  },
  signupLink: {
    color: '#4CAF50',
    fontWeight: '700',
  },
  googleButton: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    marginTop: 10,
  },

  googleContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  googleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});

export default LoginScreen;