import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Image,
  Linking,
} from 'react-native';
import { ArrowLeft, Globe, Mail, Phone, ExternalLink, ShieldCheck, FileText, Smartphone } from 'lucide-react-native';
import colors from '../../constants/colors';

const AboutScreen = ({ navigation }) => {
  const links = [
    { id: '1', title: 'Terms & Conditions', icon: FileText, url: 'https://kkd.com/terms' },
    { id: '2', title: 'Privacy Policy', icon: ShieldCheck, url: 'https://kkd.com/privacy' },
    { id: '3', title: 'Official Website', icon: Globe, url: 'https://kkd.com' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Platform</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.brandSection}>
          <View style={styles.logoWrap}>
            <Image
              source={require('../../assets/icons/Logo.png')}
              style={styles.logo}
            />
          </View>
          <Text style={styles.brandName}>Kisan Kamdhenu</Text>
          <Text style={styles.brandTag}>Excellence in Agricultural Commerce</Text>
          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>Version 1.2.0 (Build 504)</Text>
          </View>
        </View>

        <View style={styles.descSection}>
          <Text style={styles.descText}>
            Kisan Kamdhenu (KKD) is a pioneering B2B platform dedicated to revolutionizing the agricultural supply chain in India. 
            We connect farmers, wholesalers, and retailers through a seamless digital ecosystem, 
            ensuring quality, transparency, and fair trade for all stakeholders.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Legal & Documentation</Text>
          <View style={styles.itemsBlock}>
            {links.map((link) => (
              <TouchableOpacity key={link.id} style={styles.linkItem} onPress={() => Linking.openURL(link.url)}>
                <View style={[styles.itemIcon, { backgroundColor: `${colors.primary}10` }]}>
                  <link.icon size={18} color={colors.primary} />
                </View>
                <Text style={styles.linkTitle}>{link.title}</Text>
                <ExternalLink size={16} color="#C0C0C0" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Support</Text>
          <View style={styles.itemsBlock}>
            <TouchableOpacity style={styles.linkItem}>
              <View style={[styles.itemIcon, { backgroundColor: '#E3F2FD' }]}>
                <Mail size={18} color="#1565C0" />
              </View>
              <Text style={styles.linkTitle}>support@kisan-kamdhenu.com</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.linkItem}>
              <View style={[styles.itemIcon, { backgroundColor: '#FFF3E0' }]}>
                <Phone size={18} color="#E65100" />
              </View>
              <Text style={styles.linkTitle}>+91 731-4040404</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.copyrightText}>© 2026 Kisan Kamdhenu Private Limited</Text>
          <Text style={styles.locationText}>Headquarters: Indore, MP, India</Text>
        </View>

        <View style={{height: 40}} />
      </ScrollView>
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
  container: {
    flex: 1,
    backgroundColor: '#F8FBF9',
  },
  scrollContent: {
    padding: 24,
  },
  brandSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoWrap: {
    width: 120,
    height: 120,
    borderRadius: 30,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1B5E20',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 20,
  },
  brandName: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.primary,
  },
  brandTag: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '700',
    marginTop: 4,
  },
  versionBadge: {
    marginTop: 12,
    backgroundColor: 'rgba(27, 94, 32, 0.08)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  versionText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.primary,
  },
  descSection: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  descText: {
    fontSize: 14,
    color: '#4C6B59',
    lineHeight: 22,
    textAlign: 'center',
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: 4,
  },
  itemsBlock: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  itemIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  linkTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  footer: {
    marginTop: 20,
    alignItems: 'center',
  },
  copyrightText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '700',
  },
  locationText: {
    fontSize: 11,
    color: '#A0A0A0',
    marginTop: 4,
    fontWeight: '600',
  },
});

export default AboutScreen;
