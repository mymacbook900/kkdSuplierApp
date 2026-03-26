import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { ArrowLeft, ChevronRight, MessageCircleQuestion, PhoneCall, Mail, FileQuestion } from 'lucide-react-native';
import colors from '../../constants/colors';

const HelpItem = ({ icon: IconComponent, title, subtitle }) => (
  <TouchableOpacity style={styles.item} activeOpacity={0.75}>
    <View style={styles.itemLeft}>
      <View style={styles.itemIcon}>
        <IconComponent size={16} color={colors.primary} />
      </View>
      <View style={styles.itemText}>
        <Text style={styles.itemTitle}>{title}</Text>
        <Text style={styles.itemSubtitle}>{subtitle}</Text>
      </View>
    </View>
    <ChevronRight size={16} color="#9DB1A6" />
  </TouchableOpacity>
);

const HelpCenterScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6FBF8" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
        <View style={styles.backBtnPlaceholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <MessageCircleQuestion size={18} color={colors.primary} />
          <Text style={styles.bannerText}>Need quick support? Choose an option below.</Text>
        </View>

        <View style={styles.group}>
          <HelpItem icon={FileQuestion} title="FAQs" subtitle="Find answers to common questions" />
          <HelpItem icon={PhoneCall} title="Call Support" subtitle="Mon-Sat, 9:00 AM to 7:00 PM" />
          <HelpItem icon={Mail} title="Email Support" subtitle="support@kkdapp.com" />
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
  banner: {
    backgroundColor: '#EAF5EF',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  bannerText: {
    fontSize: 13,
    color: '#3D5D4D',
    fontWeight: '700',
    flex: 1,
  },
  group: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6EFEA',
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF3EF',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EAF5EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  itemText: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
  },
  itemSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: '#6C8377',
  },
});

export default HelpCenterScreen;
