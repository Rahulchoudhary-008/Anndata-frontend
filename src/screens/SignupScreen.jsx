import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  Image, KeyboardAvoidingView, Platform, Dimensions, Alert, ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { signupApi } from './Utils/auth';
import { useAuth } from '../context/AuthContext';

const { height } = Dimensions.get('window');
const isSmall = height < 680;

const SignupScreen = ({ navigation }) => {
  const { saveAuth } = useAuth();
  const [data, setData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (key, val) => setData(d => ({ ...d, [key]: val }));

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSignup = async () => {
    const { name, email, phone, password, confirmPassword } = data;
    if (!name.trim() || !email.trim() || !phone.trim() || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields'); return;
    }
    if (!isValidEmail(email)) { Alert.alert('Error', 'Enter a valid email address (e.g. name@example.com)'); return; }
    if (phone.length !== 10) { Alert.alert('Error', 'Phone number must be exactly 10 digits'); return; }
    if (password !== confirmPassword) { Alert.alert('Error', 'Passwords do not match'); return; }
    if (password.length < 6) { Alert.alert('Error', 'Password must be at least 6 characters'); return; }

    setLoading(true);
    try {
      const res = await signupApi(data);
      if (res.data.token) {
        await saveAuth(res.data.token, res.data.user);
        navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
      } else {
        Alert.alert('Success', 'Account created!', [{ text: 'OK', onPress: () => navigation.navigate('Login') }]);
      }
    } catch (err) {
      Alert.alert('Signup Failed', err?.response?.data?.message || 'Something went wrong');
    } finally { setLoading(false); }
  };

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient colors={['#1B5E20', '#2E7D32', '#43A047']} style={StyleSheet.absoluteFill} />

      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Top logo on green */}
            <View style={styles.topSection}>
              <View style={styles.logoRing}>
                <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />
              </View>
              <Text style={styles.brandName}>Anndata</Text>
              <Text style={styles.brandSub}>Join us today!</Text>
            </View>

            {/* White curved sheet */}
            <View style={styles.sheet}>
              <Text style={styles.sheetTitle}>Create Account 🎉</Text>
              <Text style={styles.sheetSub}>Fill in your details to get started</Text>

              <View style={styles.inputBox}>
                <Icon name="person" size={18} color="#4CAF50" />
                <TextInput
                  style={styles.input}
                  placeholder="Full Name"
                  placeholderTextColor="#bbb"
                  value={data.name}
                  onChangeText={t => set('name', t)}
                />
              </View>

              <View style={styles.inputBox}>
                <Icon name="email" size={18} color="#4CAF50" />
                <TextInput
                  style={styles.input}
                  placeholder="Email Address"
                  placeholderTextColor="#bbb"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={data.email}
                  onChangeText={t => set('email', t)}
                />
              </View>

              <View style={styles.inputBox}>
                <Icon name="phone" size={18} color="#4CAF50" />
                <TextInput
                  style={styles.input}
                  placeholder="Phone Number (10 digits)"
                  placeholderTextColor="#bbb"
                  keyboardType="number-pad"
                  maxLength={10}
                  value={data.phone}
                  onChangeText={t => set('phone', t.replace(/[^0-9]/g, ''))}
                />
              </View>

              <View style={styles.inputBox}>
                <Icon name="lock" size={18} color="#4CAF50" />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#bbb"
                  secureTextEntry={!showPass}
                  value={data.password}
                  onChangeText={t => set('password', t)}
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
                  value={data.confirmPassword}
                  onChangeText={t => set('confirmPassword', t)}
                />
                <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                  <Icon name={showConfirm ? 'visibility' : 'visibility-off'} size={18} color="#bbb" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.signupBtn} onPress={handleSignup} disabled={loading}>
                <LinearGradient colors={['#1B5E20', '#4CAF50']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.signupGrad}>
                  <Text style={styles.signupTxt}>{loading ? 'Creating account…' : 'Create Account'}</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity style={styles.switchRow} onPress={() => navigation.navigate('Login')}>
                <Text style={styles.switchTxt}>Already have an account? </Text>
                <Text style={styles.switchLink}>Login</Text>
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
    paddingTop: isSmall ? 16 : 28,
    paddingBottom: isSmall ? 20 : 32,
  },
  logoRing: {
    width: isSmall ? 76 : 90,
    height: isSmall ? 76 : 90,
    borderRadius: isSmall ? 38 : 45,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    marginBottom: 10,
  },
  logo: { width: isSmall ? 68 : 82, height: isSmall ? 68 : 82, borderRadius: isSmall ? 34 : 41 },
  brandName: { fontSize: isSmall ? 20 : 24, fontWeight: '900', color: '#fff', letterSpacing: 1 },
  brandSub: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 4 },

  sheet: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: isSmall ? 22 : 30,
    paddingBottom: 40,
  },
  sheetTitle: { fontSize: isSmall ? 19 : 23, fontWeight: '800', color: '#1a1a2e', marginBottom: 4 },
  sheetSub: { fontSize: 13, color: '#aaa', marginBottom: isSmall ? 18 : 24 },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#ececec',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: isSmall ? 10 : 13,
    marginBottom: isSmall ? 10 : 13,
    backgroundColor: '#fafafa',
  },
  input: { flex: 1, fontSize: 14, color: '#222', marginLeft: 10 },

  signupBtn: { borderRadius: 14, overflow: 'hidden', marginTop: 4, marginBottom: isSmall ? 18 : 24 },
  signupGrad: { paddingVertical: isSmall ? 13 : 16, alignItems: 'center' },
  signupTxt: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },

  switchRow: { flexDirection: 'row', justifyContent: 'center' },
  switchTxt: { fontSize: 13, color: '#aaa' },
  switchLink: { fontSize: 13, color: '#4CAF50', fontWeight: '700' },
});

export default SignupScreen;
