import React from 'react'
import { StyleSheet, Text, TextInput } from 'react-native'

// Disable system font scaling globally — prevents layout breaks when user increases phone font size
if (Text.defaultProps == null) (Text as any).defaultProps = {}
;(Text as any).defaultProps.allowFontScaling = false
if (TextInput.defaultProps == null) (TextInput as any).defaultProps = {}
;(TextInput as any).defaultProps.allowFontScaling = false
import { SafeAreaView } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Icon from 'react-native-vector-icons/FontAwesome'
import Home from "./src/screens/Home"
import Search from "./src/screens/Search"
import { CartProvider } from "./src/context/CartContext"
import { AuthProvider } from "./src/context/AuthContext"
import Cart from "./src/screens/Cart"
import Profile from "./src/screens/Profile"
import PersonalInfo from "./src/screens/PersonalInfo"
import DeliveryAddresses from "./src/screens/DeliveryAddresses"
import OrderHistory from "./src/screens/OrderHistory"
import LoyaltyProgram from "./src/screens/LoyaltyProgram"
import Notifications from "./src/screens/Notifications"
import PrivacySecurity from "./src/screens/PrivacySecurity"
import HelpSupport from "./src/screens/HelpSupport"
import About from "./src/screens/About"
import TermsOfService from "./src/screens/TermsOfService"
import PrivacyPolicy from "./src/screens/PrivacyPolicy"
import Licenses from "./src/screens/Licenses"
import RefundPolicy from "./src/screens/RefundPolicy"
import DeliveryPolicy from "./src/screens/DeliveryPolicy"
import LoginScreen from "./src/screens/LoginScreen"
import SignupScreen from './src/screens/SignupScreen'
import ProfileScreen from './src/screens/ProfileScreen'
import CheckoutPage from './src/screens/CheckoutPage'
import SplashScreen from './src/screens/SplashScreen'
import ForgotPassword from './src/screens/ForgotPassword'
import OtpScreen from './src/screens/OtpScreen'
import ResetPassword from './src/screens/ResetPassword'
import Chatbot from './src/screens/Chatbot'
import ProductDetail from './src/screens/ProductDetail'

const Tab = createBottomTabNavigator();
const ProfileStack = createNativeStackNavigator();
const MainStack = createNativeStackNavigator();
const CartStack = createNativeStackNavigator();

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right'
      }}
    >
      <ProfileStack.Screen name="ProfileMain" component={Profile} />
      <ProfileStack.Screen name="PersonalInfo" component={PersonalInfo} />
      <ProfileStack.Screen name="DeliveryAddresses" component={DeliveryAddresses} />
      <ProfileStack.Screen name="OrderHistory" component={OrderHistory} />
      <ProfileStack.Screen name="LoyaltyProgram" component={LoyaltyProgram} />
      <ProfileStack.Screen name="Notifications" component={Notifications} />
      <ProfileStack.Screen name="PrivacySecurity" component={PrivacySecurity} />
      <ProfileStack.Screen name="HelpSupport" component={HelpSupport} />
      <ProfileStack.Screen name="About" component={About} />
      <ProfileStack.Screen name="TermsOfService" component={TermsOfService} />
      <ProfileStack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <ProfileStack.Screen name="Licenses" component={Licenses} />
      <ProfileStack.Screen name="RefundPolicy" component={RefundPolicy} />
      <ProfileStack.Screen name="DeliveryPolicy" component={DeliveryPolicy} />
      <ProfileStack.Screen name="Chatbot" component={Chatbot} />
    </ProfileStack.Navigator>
  )
}

function CartStackNavigator() {
  return (
    <CartStack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right'
      }}
    >
      <CartStack.Screen name="CartMain" component={Cart} />
      <CartStack.Screen name="Checkout" component={CheckoutPage} />

    </CartStack.Navigator>
  )
}

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600"
        },
        tabBarStyle: {
          height: 55,
          paddingBottom: 5,
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0'
        },
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: '#6c757d'
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={24} color={color} />
          )
        }}
      />
      <Tab.Screen
        name="Search"
        component={Search}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="search" size={20} color={color} />
          )
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartStackNavigator}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="shopping-cart" size={20} color={color} />
          )
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        listeners={({ navigation }) => ({
          tabPress: e => {
            navigation.navigate('Profile', {
              screen: 'ProfileMain'
            })
          }
        })}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="user" size={20} color={color} />
          )
        }}
      />
    </Tab.Navigator>
  )
}

function MainNavigator() {
  return (
    <MainStack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{
        headerShown: false
      }}
    >
      <MainStack.Screen name="SplashScreen" component={SplashScreen} />
      <MainStack.Screen name="MainTabs" component={TabNavigator} />
      <MainStack.Screen name="Login" component={LoginScreen} />
      <MainStack.Screen name="Signup" component={SignupScreen} />
      <MainStack.Screen name="Checkout" component={CheckoutPage} />
      <MainStack.Screen name="ForgotPassword" component={ForgotPassword} />
      <MainStack.Screen name="OtpScreen" component={OtpScreen} />
      <MainStack.Screen name="ResetPassword" component={ResetPassword} />
      <MainStack.Screen name="Chatbot" component={Chatbot} />
      <MainStack.Screen name="ProductDetail" component={ProductDetail} />
    </MainStack.Navigator>
  )
}

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <NavigationContainer>
        <AuthProvider>
          <CartProvider>
            <MainNavigator />
          </CartProvider>
        </AuthProvider>
      </NavigationContainer>
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  }
})