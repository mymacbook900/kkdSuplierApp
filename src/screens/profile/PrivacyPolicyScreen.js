import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { ArrowLeft, ShieldCheck } from 'lucide-react-native';
import colors from '../../constants/colors';

const PrivacyPolicyScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6FBF8" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={styles.backBtnPlaceholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topBox}>
          <ShieldCheck size={18} color={colors.primary} />
          <Text style={styles.topBoxText}>Your data safety is our top priority.</Text>
        </View>

        <Text style={styles.sectionTitle}>1. Data Collection</Text>
        <Text style={styles.sectionText}>
          We collect basic account information, usage logs, and order metadata to provide seamless B2B commerce services.
        </Text>

        <Text style={styles.sectionTitle}>2. Data Usage</Text>
        <Text style={styles.sectionText}>
          Your data is used for account access, order processing, billing, fraud prevention, and service improvements.
        </Text>

        <Text style={styles.sectionTitle}>3. Data Sharing</Text>
        <Text style={styles.sectionText}>
          We do not sell personal data. Limited sharing may occur with payment partners and logistics providers for transaction fulfillment.
        </Text>

        <Text style={styles.sectionTitle}>4. Security Practices</Text>
        <Text style={styles.sectionText}>
          We use encryption, access controls, and monitoring systems to protect your account and transaction information.
        </Text>

        <Text style={styles.sectionTitle}>5. Contact</Text>
        <Text style={styles.sectionText}>
          For policy queries, contact privacy@kkdapp.com.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6FBF8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  backBtnPlaceholder: {
    width: 36,
    height: 36,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  content: {
    paddingHorizontal: 18,
    paddingBottom: 26,
  },
  topBox: {
    backgroundColor: '#EAF5EF',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  topBoxText: {
    fontSize: 13,
    color: '#3A5A4A',
    fontWeight: '700',
  },
  sectionTitle: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
  },
  sectionText: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 20,
    color: '#5D7468',
  },
});

export default PrivacyPolicyScreen;
