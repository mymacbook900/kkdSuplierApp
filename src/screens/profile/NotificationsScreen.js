import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { ArrowLeft, Bell, Package, Tag, Megaphone } from 'lucide-react-native';
import colors from '../../constants/colors';

const notifications = [
  {
    id: '1',
    title: 'Order Shipped',
    description: 'Your order #KKD-1209 has been shipped successfully.',
    icon: Package,
    time: '2 min ago',
  },
  {
    id: '2',
    title: 'New Offer Available',
    description: 'Flat 12% off on bulk grocery orders for today.',
    icon: Tag,
    time: '1 hour ago',
  },
  {
    id: '3',
    title: 'App Update',
    description: 'A new app update is available with performance improvements.',
    icon: Megaphone,
    time: 'Yesterday',
  },
];

const NotificationsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6FBF8" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={styles.backBtnPlaceholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {notifications.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.iconWrap}>
              <item.icon size={18} color={colors.primary} />
            </View>
            <View style={styles.textWrap}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        ))}

        <View style={styles.tipBox}>
          <Bell size={16} color={colors.primary} />
          <Text style={styles.tipText}>You can manage alert preferences from App Settings.</Text>
        </View>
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
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E6EFEA',
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EAF5EF',
    marginRight: 12,
    marginTop: 2,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
  },
  description: {
    fontSize: 13,
    color: '#5D7468',
    marginTop: 4,
    lineHeight: 18,
  },
  time: {
    marginTop: 8,
    fontSize: 11,
    color: '#8CA195',
    fontWeight: '700',
  },
  tipBox: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF5EF',
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  tipText: {
    fontSize: 12,
    color: '#3D5C4C',
    fontWeight: '600',
    flex: 1,
  },
});

export default NotificationsScreen;
