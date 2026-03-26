import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowLeft, Building2, Eye, EyeOff, LayoutGrid, Lock, Mail, Phone, User } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import colors from '../../constants/colors';

const SignupScreen = ({ navigation }) => {
  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const liftAnim = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 550,
        useNativeDriver: true,
      }),
      Animated.spring(liftAnim, {
        toValue: 0,
        tension: 28,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, liftAnim]);

  const handleSignup = () => {
    if (!businessName || !ownerName || !phone || !password) {
      Toast.show({ type: 'error', text1: 'Validation Error', text2: 'Please fill all required fields' });
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      Toast.show({ type: 'success', text1: 'Success', text2: 'B2B Account created' });
      navigation.goBack();
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0F7F3" />

      <View style={styles.bgShapeTop} />
      <View style={styles.bgShapeBottom} />

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.75}>
            <ArrowLeft size={20} color={colors.text} />
          </TouchableOpacity>

          <Animated.View style={[styles.hero, { opacity: fadeAnim, transform: [{ translateY: liftAnim }] }]}>
            <View style={styles.brandChip}>
              <LayoutGrid size={14} color={colors.primary} />
              <Text style={styles.brandChipText}>KKD ONBOARDING</Text>
            </View>
            <Text style={styles.title}>Create Business Account</Text>
            <Text style={styles.subtitle}>Get started with wholesale ordering, billing, and smart inventory flow.</Text>
          </Animated.View>

          <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: liftAnim }] }]}>
            <Text style={styles.sectionTitle}>Company Details</Text>

            <Text style={styles.label}>Business Name</Text>
            <View style={[styles.inputWrap, businessName.length > 0 && styles.inputWrapActive]}>
              <Building2 size={18} color={businessName.length > 0 ? colors.primary : '#87A397'} />
              <TextInput
                style={styles.input}
                value={businessName}
                onChangeText={setBusinessName}
                placeholder="e.g. Sharma Traders"
                placeholderTextColor="#95AEA1"
              />
            </View>

            <Text style={styles.label}>Owner Name</Text>
            <View style={[styles.inputWrap, ownerName.length > 0 && styles.inputWrapActive]}>
              <User size={18} color={ownerName.length > 0 ? colors.primary : '#87A397'} />
              <TextInput
                style={styles.input}
                value={ownerName}
                onChangeText={setOwnerName}
                placeholder="Full Name"
                placeholderTextColor="#95AEA1"
              />
            </View>

            <Text style={styles.label}>Phone Number</Text>
            <View style={[styles.inputWrap, phone.length > 0 && styles.inputWrapActive]}>
              <Phone size={18} color={phone.length > 0 ? colors.primary : '#87A397'} />
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="+91"
                placeholderTextColor="#95AEA1"
              />
            </View>

            <Text style={styles.label}>Email (Optional)</Text>
            <View style={[styles.inputWrap, email.length > 0 && styles.inputWrapActive]}>
              <Mail size={18} color={email.length > 0 ? colors.primary : '#87A397'} />
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="business.email@example.com"
                placeholderTextColor="#95AEA1"
              />
            </View>

            <Text style={styles.label}>Password</Text>
            <View style={[styles.inputWrap, password.length > 0 && styles.inputWrapActive]}>
              <Lock size={18} color={password.length > 0 ? colors.primary : '#87A397'} />
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholder="Create strong password"
                placeholderTextColor="#95AEA1"
              />
              <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
                {showPassword ? <EyeOff size={18} color="#7C9287" /> : <Eye size={18} color="#7C9287" />}
              </TouchableOpacity>
            </View>

            <Text style={styles.termsHint}>By continuing, you agree to KKD B2B Terms and Privacy Policy.</Text>

            <TouchableOpacity
              style={[styles.primaryBtn, isLoading && styles.primaryBtnDisabled]}
              activeOpacity={0.9}
              onPress={handleSignup}
              disabled={isLoading}
            >
              <Text style={styles.primaryBtnText}>{isLoading ? 'Processing...' : 'Register Business'}</Text>
            </TouchableOpacity>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Already registered? </Text>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.footerAction}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F7F3',
  },
  bgShapeTop: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    top: -70,
    right: -70,
    backgroundColor: '#DCEFE2',
  },
  bgShapeBottom: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    bottom: -80,
    left: -70,
    backgroundColor: '#E2F3E8',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 26,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D3E7DB',
    backgroundColor: '#FFFFFF',
  },
  hero: {
    marginTop: 12,
    marginBottom: 14,
  },
  brandChip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E4F3EA',
    borderColor: '#CDE7D7',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 10,
  },
  brandChipText: {
    marginLeft: 6,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.9,
    color: '#315846',
  },
  title: {
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '900',
    color: '#163A2A',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: '#537263',
    fontWeight: '600',
    maxWidth: 350,
  },
  card: {
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: '#DAEDE2',
    padding: 18,
    shadowColor: '#1A4F35',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 7,
  },
  sectionTitle: {
    color: '#305342',
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  label: {
    marginTop: 10,
    marginBottom: 7,
    marginLeft: 2,
    fontSize: 12,
    fontWeight: '800',
    color: '#4E6B5D',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4E7DC',
    backgroundColor: '#FAFDFC',
    borderRadius: 14,
    minHeight: 52,
    paddingHorizontal: 14,
  },
  inputWrapActive: {
    borderColor: '#9FC7AF',
    backgroundColor: '#FFFFFF',
  },
  input: {
    flex: 1,
    marginLeft: 10,
    marginRight: 8,
    color: '#1D3228',
    fontSize: 15,
    fontWeight: '700',
  },
  termsHint: {
    marginTop: 12,
    fontSize: 11,
    lineHeight: 17,
    color: '#678477',
    fontWeight: '600',
  },
  primaryBtn: {
    marginTop: 14,
    backgroundColor: colors.primary,
    minHeight: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  primaryBtnDisabled: {
    opacity: 0.7,
  },
  primaryBtnText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  footerRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#6D8478',
    fontWeight: '700',
  },
  footerAction: {
    fontSize: 13,
    color: '#175D39',
    fontWeight: '900',
  },
});

export default SignupScreen;
