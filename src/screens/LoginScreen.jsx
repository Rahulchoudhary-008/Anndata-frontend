import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  Image, KeyboardAvoidingView, Platform, Dimensions, Alert, ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { loginApi, googleAuthApi } from './Utils/auth';
import { useAuth } from '../context/AuthContext';

const { width, height } = Dimensions.get('window');
const isSmall = height < 680;

const LoginScreen = ({ navigation }) => {
  const { saveAuth } = useAuth();
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '576092154048-2mrd72lnl157ljkoqu7vo2ngmiu624su.apps.googleusercontent.com',
      offlineAccess: false,
    });
  }, []);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleLogin = async () => {
    if (!loginData.email.trim() || !loginData.password) {
      Alert.alert('Error', 'Please fill all fields'); return;
    }
    if (!isValidEmail(loginData.email)) {
      Alert.alert('Error', 'Enter a valid email address (e.g. name@example.com)'); return;
    }
    setLoading(true);
    try {
      const res = await loginApi(loginData);
      if (!res.data.token) { Alert.alert('Error', 'Token not received'); return; }
      await saveAuth(res.data.token, res.data.user);
      navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
    } catch (err) {
      Alert.alert('Login Failed', err?.response?.data?.message || err?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  const handleGoogleLogin = async () => {
    try {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const result = await GoogleSignin.signIn();
      if (result?.type === 'cancelled') return;
      if (result?.type && result.type !== 'success') {
        Alert.alert('Google Login', `Sign-in returned: ${result.type}`);
        return;
      }
      const idToken = result?.data?.idToken ?? result?.idToken ?? null;
      if (!idToken) { Alert.alert('Login Error', 'Could not get Google token. Try removing and re-adding your Google account in device Settings.'); return; }
      const res = await googleAuthApi({ idToken });
      if (!res.data?.token) { Alert.alert('Login Error', res.data?.message || 'No token'); return; }
      await saveAuth(res.data.token, res.data.user);
      navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
    } catch (error) {
      const code = error?.code;
      if (code === 'SIGN_IN_CANCELLED' || code === 'IN_PROGRESS') return;
      if (code === 'PLAY_SERVICES_NOT_AVAILABLE') { Alert.alert('Error', 'Google Play Services not available.'); return; }
      if (code === 10 || String(code) === '10') { Alert.alert('Config Error', 'SHA-1 not registered in Firebase.'); return; }
      Alert.alert('Google Login Failed', `Code: ${code}\n${error?.message || 'Please try again.'}`);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f0f4f0' }}>
      {/* Full green background */}
      <LinearGradient colors={['#1B5E20', '#2E7D32', '#43A047']} style={StyleSheet.absoluteFill} />

      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Top logo section — sits on the green */}
            <View style={styles.topSection}>
              <View style={styles.logoRing}>
                <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />
              </View>
              <Text style={styles.brandName}>Anndata</Text>
              <Text style={styles.brandSub}>Fresh Dairy, Delivered Daily</Text>
            </View>

            {/* White sheet — covers bottom, curved top */}
            <View style={styles.sheet}>
              <Text style={styles.sheetTitle}>Welcome Back 👋</Text>
              <Text style={styles.sheetSub}>Sign in to continue</Text>

              {/* Email */}
              <View style={styles.inputBox}>
                <Icon name="email" size={18} color="#4CAF50" />
                <TextInput
                  style={styles.input}
                  placeholder="Email Address"
                  placeholderTextColor="#bbb"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={loginData.email}
                  onChangeText={t => setLoginData({ ...loginData, email: t })}
                />
              </View>

              {/* Password */}
              <View style={styles.inputBox}>
                <Icon name="lock" size={18} color="#4CAF50" />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#bbb"
                  secureTextEntry={!showPassword}
                  value={loginData.password}
                  onChangeText={t => setLoginData({ ...loginData, password: t })}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Icon name={showPassword ? 'visibility' : 'visibility-off'} size={18} color="#bbb" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')} style={styles.forgotWrap}>
                <Text style={styles.forgotTxt}>Forgot Password?</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
                <LinearGradient colors={['#1B5E20', '#4CAF50']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.loginGrad}>
                  <Text style={styles.loginTxt}>{loading ? 'Logging in…' : 'Login'}</Text>
                </LinearGradient>
              </TouchableOpacity>

              <View style={styles.divider}>
                <View style={styles.divLine} />
                <Text style={styles.divTxt}>OR</Text>
                <View style={styles.divLine} />
              </View>

              <TouchableOpacity style={styles.googleBtn} onPress={handleGoogleLogin}>
                <Text style={styles.googleG}>G</Text>
                <Text style={styles.googleTxt}>Continue with Google</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.switchRow} onPress={() => navigation.navigate('Signup')}>
                <Text style={styles.switchTxt}>Don't have an account? </Text>
                <Text style={styles.switchLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  topSection: {
    alignItems: 'center',
    paddingTop: isSmall ? 20 : 36,
    paddingBottom: isSmall ? 28 : 40,
  },
  logoRing: {
    width: isSmall ? 80 : 96,
    height: isSmall ? 80 : 96,
    borderRadius: isSmall ? 40 : 48,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    marginBottom: 12,
  },
  logo: { width: isSmall ? 72 : 88, height: isSmall ? 72 : 88, borderRadius: isSmall ? 36 : 44 },
  brandName: { fontSize: isSmall ? 22 : 26, fontWeight: '900', color: '#fff', letterSpacing: 1 },
  brandSub: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 4 },

  sheet: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: isSmall ? 24 : 32,
    paddingBottom: 40,
    minHeight: height * 0.62,
  },
  sheetTitle: { fontSize: isSmall ? 20 : 24, fontWeight: '800', color: '#1a1a2e', marginBottom: 4 },
  sheetSub: { fontSize: 13, color: '#aaa', marginBottom: isSmall ? 20 : 28 },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#ececec',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: isSmall ? 11 : 14,
    marginBottom: 14,
    backgroundColor: '#fafafa',
  },
  input: { flex: 1, fontSize: 14, color: '#222', marginLeft: 10 },

  forgotWrap: { alignSelf: 'flex-end', marginBottom: isSmall ? 18 : 24 },
  forgotTxt: { fontSize: 13, color: '#4CAF50', fontWeight: '600' },

  loginBtn: { borderRadius: 14, overflow: 'hidden', marginBottom: isSmall ? 18 : 22 },
  loginGrad: { paddingVertical: isSmall ? 14 : 16, alignItems: 'center' },
  loginTxt: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },

  divider: { flexDirection: 'row', alignItems: 'center', marginBottom: isSmall ? 16 : 20 },
  divLine: { flex: 1, height: 1, backgroundColor: '#eee' },
  divTxt: { marginHorizontal: 12, fontSize: 12, color: '#ccc', fontWeight: '700' },

  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: 14,
    paddingVertical: isSmall ? 12 : 14,
    marginBottom: isSmall ? 20 : 28,
    backgroundColor: '#fff',
  },
  googleG: { fontSize: 15, fontWeight: '900', color: '#4285F4', marginRight: 10 },
  googleTxt: { fontSize: 14, fontWeight: '700', color: '#444' },

  switchRow: { flexDirection: 'row', justifyContent: 'center' },
  switchTxt: { fontSize: 13, color: '#aaa' },
  switchLink: { fontSize: 13, color: '#4CAF50', fontWeight: '700' },
});

export default LoginScreen;
