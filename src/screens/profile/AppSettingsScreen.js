import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { ArrowLeft, ChevronRight, Bell, Globe, ShieldCheck, Moon, Smartphone } from 'lucide-react-native';
import colors from '../../constants/colors';

const SettingRow = ({ icon: IconComponent, title, value }) => (
  <TouchableOpacity style={styles.row} activeOpacity={0.75}>
    <View style={styles.rowLeft}>
      <View style={styles.rowIcon}>
        <IconComponent size={16} color={colors.primary} />
      </View>
      <Text style={styles.rowTitle}>{title}</Text>
    </View>
    <View style={styles.rowRight}>
      {!!value && <Text style={styles.rowValue}>{value}</Text>}
      <ChevronRight size={16} color="#9CB0A4" />
    </View>
  </TouchableOpacity>
);

const AppSettingsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6FBF8" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>App Settings</Text>
        <View style={styles.backBtnPlaceholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>General</Text>
        <View style={styles.group}>
          <SettingRow icon={Bell} title="Push Notifications" value="Enabled" />
          <SettingRow icon={Globe} title="Language" value="English" />
          <SettingRow icon={Moon} title="Theme" value="Light" />
        </View>

        <Text style={styles.sectionTitle}>Security</Text>
        <View style={styles.group}>
          <SettingRow icon={ShieldCheck} title="Privacy Controls" value="Standard" />
          <SettingRow icon={Smartphone} title="Connected Devices" value="2" />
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
    paddingBottom: 28,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#6F877A',
    marginTop: 10,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  group: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6EFEA',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF3EF',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rowIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EAF5EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  rowTitle: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '700',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rowValue: {
    fontSize: 12,
    color: '#6B8174',
    fontWeight: '700',
  },
});

export default AppSettingsScreen;
