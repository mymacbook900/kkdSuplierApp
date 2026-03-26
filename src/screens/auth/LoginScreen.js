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
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle2, Eye, EyeOff, LayoutGrid, Lock, ShieldCheck, User } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import { loginUser } from '../../redux/slices/authSlice';
import colors from '../../constants/colors';

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const liftAnim = useRef(new Animated.Value(18)).current;

  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.auth);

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

  const handleLogin = async () => {
    if (!username || !password) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Enter credentials to proceed',
      });
      return;
    }

    const resultAction = await dispatch(loginUser({ username, password }));
    if (loginUser.fulfilled.match(resultAction)) {
      Toast.show({ type: 'success', text1: 'Welcome Back!', text2: 'Login success' });
    } else {
      Toast.show({ type: 'error', text1: 'Login Failed', text2: resultAction.payload || 'Invalid credentials' });
    }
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
          <Animated.View style={[styles.hero, { opacity: fadeAnim, transform: [{ translateY: liftAnim }] }]}>
            <View style={styles.brandChip}>
              <LayoutGrid size={15} color={colors.primary} />
              <Text style={styles.brandChipText}>KKD BUSINESS</Text>
            </View>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Securely access your B2B dashboard and continue your workflow.</Text>
          </Animated.View>

          <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: liftAnim }] }]}>
         

            <Text style={styles.label}>Username</Text>
            <View style={[styles.inputWrap, username.length > 0 && styles.inputWrapActive]}>
              <User size={18} color={username.length > 0 ? colors.primary : '#87A397'} />
              <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                placeholder="Enter your username"
                placeholderTextColor="#95AEA1"
              />
              {username.length > 0 && <CheckCircle2 size={16} color={colors.success} />}
            </View>

            <Text style={styles.label}>Password</Text>
            <View style={[styles.inputWrap, password.length > 0 && styles.inputWrapActive]}>
              <Lock size={18} color={password.length > 0 ? colors.primary : '#87A397'} />
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor="#95AEA1"
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
                {showPassword ? <EyeOff size={18} color="#7C9287" /> : <Eye size={18} color="#7C9287" />}
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.forgotBtn} activeOpacity={0.7}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.primaryBtn, isLoading && styles.primaryBtnDisabled]}
              activeOpacity={0.9}
              onPress={handleLogin}
              disabled={isLoading}
            >
              <Text style={styles.primaryBtnText}>{isLoading ? 'Authenticating...' : 'Sign In'}</Text>
            </TouchableOpacity>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>New to platform? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                <Text style={styles.footerAction}>Create Account</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          <Text style={styles.bottomHelp}>Need assistance? Contact support team</Text>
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
    width: 260,
    height: 260,
    borderRadius: 140,
    top: -80,
    right: -60,
    backgroundColor: '#DCEFE2',
  },
  bgShapeBottom: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    bottom: -90,
    left: -80,
    backgroundColor: '#E2F3E8',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 26,
    justifyContent: 'center',
  },
  hero: {
    marginBottom: 18,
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
    marginBottom: 12,
  },
  brandChipText: {
    marginLeft: 6,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
    color: '#315846',
  },
  title: {
    fontSize: 34,
    lineHeight: 38,
    fontWeight: '900',
    color: '#163A2A',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    color: '#537263',
    fontWeight: '600',
    maxWidth: 340,
  },
  card: {
    borderRadius: 26,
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
  demoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECF7F1',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4EBDD',
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 14,
  },
  demoText: {
    marginLeft: 6,
    color: '#365646',
    fontSize: 12,
    fontWeight: '700',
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
    minHeight: 54,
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
  forgotBtn: {
    marginTop: 12,
    alignSelf: 'flex-end',
  },
  forgotText: {
    color: '#1D6A41',
    fontWeight: '800',
    fontSize: 13,
  },
  primaryBtn: {
    marginTop: 16,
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
    marginTop: 16,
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
  bottomHelp: {
    textAlign: 'center',
    marginTop: 16,
    color: '#628071',
    fontWeight: '700',
    fontSize: 12,
  },
});

export default LoginScreen;
