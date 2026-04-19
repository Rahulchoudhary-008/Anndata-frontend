import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect } from 'react'

// ✅ Memoized reusable input field
const InputField = React.memo(({ label, value, onChangeText, editable, keyboardType = 'default', placeholder }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={[
        styles.input,
        editable && styles.inputEditable,
        !editable && styles.inputReadOnly
      ]}
      value={value}
      onChangeText={onChangeText}
      editable={editable}
      keyboardType={keyboardType}
      placeholder={placeholder}
      placeholderTextColor="#999"
    />
  </View>
));


const PersonalInfo = ({ navigation }) => {
  useEffect(() => {
  const loadUser = async () => {
    const storedUser = await AsyncStorage.getItem('user')

    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)

      setUser({
        name: parsedUser.name || '',
        email: parsedUser.email || '',
        phone: parsedUser.phone || '',
        dateOfBirth: parsedUser.dateOfBirth || '',
        gender: parsedUser.gender || ''
      })
    }
  }

  loadUser()
}, [])
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: ""
  });

  const [isEditing, setIsEditing] = useState(false);
  const [originalUser, setOriginalUser] = useState({ ...user });

  const handleEdit = () => {
    setOriginalUser({ ...user });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setUser({ ...originalUser });
    setIsEditing(false);
  };

  const handleSave = () => {
    if (!user.name.trim()) return Alert.alert('Error', 'Please enter your full name');
    if (!user.email.trim()) return Alert.alert('Error', 'Please enter your email address');
    if (!user.phone.trim()) return Alert.alert('Error', 'Please enter your phone number');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) return Alert.alert('Error', 'Please enter a valid email address');

    if (user.phone.length < 10) return Alert.alert('Error', 'Please enter a valid phone number');

    console.log('Saving user data:', user);
    setIsEditing(false);
    Alert.alert('Success', 'Your information has been updated successfully!');
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4CAF50', '#4CAF50']} style={styles.header}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Personal Information</Text>
            <Text style={styles.subtitle}>
              {isEditing ? 'Edit your personal details' : 'Update your personal details'}
            </Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        <View style={styles.form}>
          <InputField
            label="Full Name"
            value={user.name}
            onChangeText={(text) => setUser({ ...user, name: text })}
            editable={isEditing}
            placeholder="Enter your full name"
          />

          <InputField
            label="Email Address"
            value={user.email}
            onChangeText={(text) => setUser({ ...user, email: text })}
            editable={isEditing}
            keyboardType="email-address"
            placeholder="Enter your email address"
          />

          <InputField
            label="Phone Number"
            value={user.phone}
            onChangeText={(text) => setUser({ ...user, phone: text })}
            editable={isEditing}
            keyboardType="phone-pad"
            placeholder="Enter your phone number"
          />

          <InputField
            label="Date of Birth"
            value={user.dateOfBirth}
            onChangeText={(text) => setUser({ ...user, dateOfBirth: text })}
            editable={isEditing}
            placeholder="YYYY-MM-DD"
          />

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Gender</Text>
            {isEditing ? (
              <View style={styles.genderContainer}>
                {['Male', 'Female', 'Other'].map((gender) => (
                  <TouchableOpacity
                    key={gender}
                    style={[
                      styles.genderOption,
                      user.gender === gender && styles.genderOptionSelected
                    ]}
                    onPress={() => setUser({ ...user, gender })}
                  >
                    <Text
                      style={[
                        styles.genderText,
                        user.gender === gender && styles.genderTextSelected
                      ]}
                    >
                      {gender}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <TextInput
                style={styles.inputReadOnly}
                value={user.gender}
                editable={false}
              />
            )}
          </View>

          {isEditing ? (
            <View style={styles.buttonGroup}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                <Icon name="close" size={20} color="#fff" />
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Icon name="check" size={20} color="#fff" />
                <Text style={styles.saveButtonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
              <Icon name="edit" size={20} color="#fff" />
              <Text style={styles.editButtonText}>Edit Information</Text>
            </TouchableOpacity>
          )}

          {isEditing && (
            <View style={styles.helpContainer}>
              <Icon name="info" size={16} color="#6c757d" />
              <Text style={styles.helpText}>
                Make your changes and tap Save to update your information
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default React.memo(PersonalInfo);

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
    paddingHorizontal: 20,
  },
  backButton: {
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginTop: 4,
  },
  main: {
    flex: 1,
  },
  form: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
  },
  inputEditable: {
    borderColor: '#4CAF50',
    backgroundColor: '#fff',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inputReadOnly: {
    borderColor: '#e9ecef',
    backgroundColor: '#f8f9fa',
    color: '#6c757d',
    padding: 16,
    borderRadius: 12,
  },
  genderContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
},
  genderOption: {
  flex: 1,
  paddingVertical: 14,
  marginHorizontal: 4,  
  borderRadius: 12,
  backgroundColor: '#f8f9fa',
  borderWidth: 2,
  borderColor: 'transparent',
  alignItems: 'center',
},
  genderOptionSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  genderText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6c757d',
    flexWrap: 'wrap',
  },
  genderTextSelected: {
    color: '#ffffff',
  },
  buttonGroup: {
    flexDirection: 'row',
   justifyContent: 'space-between',
    marginTop: 20,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 20,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    marginLeft: 6,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1, 
  },
  cancelButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6c757d',
    padding: 16,
    borderRadius: 12,
    marginRight: 6,
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1,
  },
  helpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    gap: 8,
  },
  helpText: {
    fontSize: 12,
    color: '#6c757d',
    flex: 1,
    lineHeight: 16,
  },
});
