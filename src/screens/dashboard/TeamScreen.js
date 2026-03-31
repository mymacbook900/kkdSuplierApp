import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { UsersRound, Phone, MessageSquare, Briefcase } from 'lucide-react-native';
import colors from '../../constants/colors';
import Card from '../../components/common/Card';

const DUMMY_TEAM = [
  { id: '1', name: 'Lakshya Raj', role: 'Sales Manager', phone: '+91 9876543210', initial: 'LR' },
  { id: '2', name: 'Ankit Sharma', role: 'Area Executive', phone: '+91 9876543211', initial: 'AS' },
  { id: '3', name: 'Bhumit Singh', role: 'Product Specialist', phone: '+91 9876543212', initial: 'BS' },
  { id: '4', name: 'Rohan Gupta', role: 'Support Representative', phone: '+91 9876543213', initial: 'RG' },
];

const TeamScreen = () => {
  const renderMemberItem = ({ item }) => (
    <Card style={styles.memberCard}>
      <View style={styles.memberHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.initial}</Text>
        </View>
        <View style={styles.memberInfo}>
          <Text style={styles.memberName}>{item.name}</Text>
          <View style={styles.roleContainer}>
            <Briefcase size={12} color="#5B7266" />
            <Text style={styles.roleText}>{item.role}</Text>
          </View>
        </View>
      </View>
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.iconBtn}>
          <Phone size={18} color={colors.primary} />
          <Text style={styles.iconBtnText}>Call</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
          <MessageSquare size={18} color="#2196F3" />
          <Text style={styles.iconBtnText}>Chat</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <UsersRound size={32} color={colors.primary} />
        <Text style={styles.title}>Your Team Members</Text>
        <Text style={styles.subtitle}>Directly reach your colleagues</Text>
      </View>
      <FlatList
        data={DUMMY_TEAM}
        keyExtractor={item => item.id}
        renderItem={renderMemberItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDF5EF',
  },
  header: {
    padding: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E0F2F1',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1D2F26',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#5B7266',
    marginTop: 4,
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
  },
  memberCard: {
    padding: 16,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  memberHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primary,
  },
  memberInfo: {
    marginLeft: 16,
    flex: 1,
  },
  memberName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1D2F26',
    marginBottom: 4,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roleText: {
    fontSize: 14,
    color: '#5B7266',
    marginLeft: 6,
    fontWeight: '600',
  },
  actionRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#F1F8F4',
    paddingTop: 14,
    justifyContent: 'space-around',
  },
  iconBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#38604B',
    marginLeft: 10,
  },
});

export default TeamScreen;
