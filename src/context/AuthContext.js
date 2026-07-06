import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { getMeApi } from '../screens/Utils/auth';

GoogleSignin.configure({
  webClientId: '576092154048-2mrd72lnl157ljkoqu7vo2ngmiu624su.apps.googleusercontent.com',
});

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('token');
      const storedUser = await AsyncStorage.getItem('user');
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        // refresh user data from backend
        try {
          const res = await getMeApi();
          setUser(res.data);
          await AsyncStorage.setItem('user', JSON.stringify(res.data));
        } catch (err) {
          // only logout on 401 (invalid/expired token), not on network errors
          const status = err?.response?.status;
          if (status === 401) {
            await clearAuth();
          }
          // network error / backend down → keep existing local auth, stay logged in
        }
      }
    } catch (e) {
      console.log('Auth load error:', e);
    } finally {
      setLoading(false);
    }
  };

  const saveAuth = async (tokenVal, userData) => {
    if (tokenVal) {
      await AsyncStorage.setItem('token', tokenVal);
      setToken(tokenVal);
    }
    if (userData) {
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
    }
  };

  const clearAuth = async () => {
    await AsyncStorage.multiRemove(['token', 'user']);
    setToken(null);
    setUser(null);
  };

  const logout = async () => {
    try {
      const isSignedIn = await GoogleSignin.isSignedIn();
      if (isSignedIn) await GoogleSignin.signOut();
    } catch {}
    await clearAuth();
  };

  const refreshUser = async () => {
    try {
      const res = await getMeApi();
      setUser(res.data);
      await AsyncStorage.setItem('user', JSON.stringify(res.data));
    } catch {}
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, saveAuth, logout, refreshUser, isLoggedIn: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
