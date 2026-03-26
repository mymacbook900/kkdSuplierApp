import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  User,
  ChevronRight,
  Plus,
  MapPin,
  CreditCard,
  Bell,
  HelpCircle,
  Info,
  LogOut,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ExternalLink,
} from 'lucide-react-native';

import { logoutUser } from '../../redux/slices/authSlice';
import colors from '../../constants/colors';
import fonts from '../../constants/fonts';

const ProfileItem = ({ icon: IconComponent, title, value, showArrow = true, color = colors.primary, onPress }) => (
  <TouchableOpacity style={styles.profileItem} activeOpacity={0.7} onPress={onPress}>
    <View style={styles.itemLeft}>
      <View style={[styles.itemIcon, { backgroundColor: `${color}15` }]}>
        <IconComponent size={20} color={color} />
      </View>
      <Text style={styles.itemTitle}>{title}</Text>
    </View>
    <View style={styles.itemRight}>
      {value && <Text style={styles.itemValue}>{value}</Text>}
      {showArrow && <ChevronRight size={18} color="#C0C0C0" />}
    </View>
  </TouchableOpacity>
);

const ProfileScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const stats = [
    { label: 'Orders', value: '12', icon: ShoppingBag },
    { label: 'Balance', value: '₹4.5k', icon: CreditCard },
    { label: 'Level', value: 'Gold', icon: ShieldCheck },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerBackground}>
            <View style={styles.headerOrb} />
          </View>
          
          <View style={styles.headerContent}>
            <Text style={styles.screenHeaderTitle}>My Profile</Text>
            
            <View style={styles.profileBox}>
              <View style={styles.avatarWrap}>
                <Image
                  source={{ uri: user?.profileImage || 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=200&h=200' }}
                  style={styles.avatar}
                />
                <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('EditProfile')}>
                  <ExternalLink size={14} color="#FFF" />
                </TouchableOpacity>
              </View>
              
              <Text style={styles.userName}>{user?.name || 'Rahul Sharma'}</Text>
              <Text style={styles.userRole}>{user?.designation || 'Business Partner'}</Text>
              
              <View style={styles.idBadge}>
                <Text style={styles.idText}>ID: KKD-9821</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.statsCard}>
          {stats.map((stat, idx) => (
            <React.Fragment key={stat.label}>
              <View style={styles.statBox}>
                <stat.icon size={16} color={colors.primary} />
                <Text style={styles.statVal}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
              {idx < stats.length - 1 && <View style={styles.statDivider} />}
            </React.Fragment>
          ))}
        </View>

        <View style={styles.mainContent}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Business Portfolio</Text>
            <View style={styles.itemsBlock}>
              <ProfileItem 
                icon={User} 
                title="Business Information" 
                onPress={() => navigation.navigate('EditProfile')} 
              />
              <ProfileItem 
                icon={MapPin} 
                title="Warehouse Addresses" 
                onPress={() => navigation.navigate('SavedAddresses')} 
              />
              <ProfileItem icon={CreditCard} title="B2B Payment Methods" value="Visa **34" />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Preferences</Text>
            <View style={styles.itemsBlock}>
              <ProfileItem icon={Bell} title="Notifications" value="On" onPress={() => navigation.navigate('Notifications')} />
              <ProfileItem icon={Settings} title="App Settings" onPress={() => navigation.navigate('AppSettings')} />
              <ProfileItem icon={ShieldCheck} title="Privacy & Security" onPress={() => navigation.navigate('PrivacyPolicy')} />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Support</Text>
            <View style={styles.itemsBlock}>
              <ProfileItem icon={HelpCircle} title="Help Center" onPress={() => navigation.navigate('HelpCenter')} />
              <ProfileItem 
                icon={Info} 
                title="About KKD Platform" 
                onPress={() => navigation.navigate('About')} 
              />
            </View>
          </View>

          <TouchableOpacity 
            style={styles.logoutBtn} 
            onPress={() => dispatch(logoutUser())}
          >
            <LogOut size={20} color={colors.error} />
            <Text style={styles.logoutText}>Logout Account</Text>
          </TouchableOpacity>

          <Text style={styles.versionText}>Version 1.2.0 • Build 2026</Text>
          <View style={{height: 40}} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  container: {
    flex: 1,
    backgroundColor: '#F8FBF9',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: 20,
    paddingBottom: 60,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: 'hidden',
  },
  headerBackground: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.2,
  },
  headerOrb: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  headerContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  screenHeaderTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFF',
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  profileBox: {
    alignItems: 'center',
  },
  avatarWrap: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  editBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.orange,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.primary,
  },
  userName: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFF',
  },
  userRole: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 4,
    fontWeight: '600',
  },
  idBadge: {
    marginTop: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  idText: {
    fontSize: 11,
    color: '#FFF',
    fontWeight: '800',
    letterSpacing: 1,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    marginHorizontal: 24,
    marginTop: -40,
    borderRadius: 24,
    paddingVertical: 20,
    shadowColor: '#1B5E20',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 10,
    alignItems: 'center',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.text,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: '60%',
    backgroundColor: '#F0F0F0',
  },
  mainContent: {
    padding: 24,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 14,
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
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  itemTitle: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '700',
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemValue: {
    fontSize: 13,
    color: colors.textSecondary,
    marginRight: 8,
    fontWeight: '600',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF1F1',
    paddingVertical: 18,
    borderRadius: 20,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#FFE0E0',
  },
  logoutText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '800',
    color: colors.error,
  },
  versionText: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 24,
    fontWeight: '600',
  },
});

export default ProfileScreen;
