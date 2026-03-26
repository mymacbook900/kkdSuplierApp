import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { ArrowLeft, Camera, User, Mail, Phone, MapPin, Briefcase } from 'lucide-react-native';
import { useSelector } from 'react-redux';
import colors from '../../constants/colors';

const InputField = ({ label, value, onChangeText, icon: Icon, placeholder, keyboardType = 'default' }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputWrap}>
      <View style={styles.iconWrap}>
        <Icon size={18} color={colors.primary} />
      </View>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#999"
        keyboardType={keyboardType}
      />
    </View>
  </View>
);

const EditProfileScreen = ({ navigation }) => {
  const { user } = useSelector((state) => state.auth);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState('rahul.sharma@kkd.com');
  const [phone, setPhone] = useState('+91 98765-43210');
  const [designation, setDesignation] = useState(user?.designation || 'Business Manager');
  const [location, setLocation] = useState('Indore, MP');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <TouchableOpacity style={styles.saveBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.photoSection}>
            <View style={styles.avatarWrap}>
              <Image
                source={{ uri: user?.profileImage || 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=200&h=200' }}
                style={styles.avatar}
              />
              <TouchableOpacity style={styles.cameraBtn}>
                <Camera size={16} color="#FFF" />
              </TouchableOpacity>
            </View>
            <Text style={styles.photoHint}>Tap to change photo</Text>
          </View>

          <View style={styles.formSection}>
            <InputField 
              label="Full Name" 
              value={name} 
              onChangeText={setName} 
              icon={User} 
              placeholder="Your Name"
            />
            <InputField 
              label="Email Address" 
              value={email} 
              onChangeText={setEmail} 
              icon={Mail} 
              placeholder="your.email@example.com"
              keyboardType="email-address"
            />
            <InputField 
              label="Phone Number" 
              value={phone} 
              onChangeText={setPhone} 
              icon={Phone} 
              placeholder="+91 XXXXX XXXXX"
              keyboardType="phone-pad"
            />
            <InputField 
              label="Designation" 
              value={designation} 
              onChangeText={setDesignation} 
              icon={Briefcase} 
              placeholder="e.g. Retailer, Wholesaler"
            />
            <InputField 
              label="Primary Location" 
              value={location} 
              onChangeText={setLocation} 
              icon={MapPin} 
              placeholder="e.g. City, State"
            />
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Verification Data</Text>
            <Text style={styles.infoSub}>
              To update verified business parameters, please contact the support team with valid documents.
            </Text>
          </View>

          <View style={{height: 40}} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: `${colors.primary}15`,
    borderRadius: 10,
  },
  saveText: {
    color: colors.primary,
    fontWeight: '800',
    fontSize: 14,
  },
  container: {
    flex: 1,
    backgroundColor: '#F8FBF9',
  },
  scrollContent: {
    padding: 24,
  },
  photoSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#FFF',
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: colors.primary,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  photoHint: {
    marginTop: 10,
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  formSection: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#1B5E20',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 52,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  iconWrap: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    fontWeight: '600',
  },
  infoBox: {
    marginTop: 24,
    padding: 16,
    backgroundColor: '#FFF1D1',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFE4A1',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#8A6D00',
    marginBottom: 4,
  },
  infoSub: {
    fontSize: 12,
    color: '#A1851F',
    lineHeight: 18,
    fontWeight: '500',
  },
});

export default EditProfileScreen;
