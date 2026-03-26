import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  Platform,
} from 'react-native';
import { ArrowLeft, MapPin, Plus, Trash2, Edit2, ShieldCheck, Warehouse } from 'lucide-react-native';
import colors from '../../constants/colors';

const ADDRESSES = [
  {
    id: '1',
    name: 'Main Warehouse',
    address: 'Plot No. 124, Sector A, Sanwer Road Industrial Area',
    city: 'Indore, MP - 452015',
    type: 'Warehouse',
    isPrimary: true,
  },
  {
    id: '2',
    name: 'Retail Outlet',
    address: 'Shop No. 42, Krishi Mandi, Choithram Crossing',
    city: 'Indore, MP - 452001',
    type: 'Store',
    isPrimary: false,
  },
  {
    id: '3',
    name: 'Secondary Storage',
    address: 'Warehouse No. 9, Agri-Park Phase II',
    city: 'Ujjain, MP - 456001',
    type: 'Warehouse',
    isPrimary: false,
  },
];

const AddressItem = ({ item }) => (
  <View style={[styles.addressCard, item.isPrimary && styles.primaryCard]}>
    <View style={styles.cardHeader}>
      <View style={styles.titleRow}>
        <View style={[styles.iconWrap, { backgroundColor: item.type === 'Warehouse' ? '#E3F2FD' : '#F3E5F5' }]}>
          {item.type === 'Warehouse' ? <Warehouse size={18} color="#1565C0" /> : <MapPin size={18} color="#7B1FA2" />}
        </View>
        <View>
          <Text style={styles.cardName}>{item.name}</Text>
          <Text style={styles.cardType}>{item.type}</Text>
        </View>
      </View>
      {item.isPrimary && (
        <View style={styles.primaryBadge}>
          <ShieldCheck size={12} color={colors.primary} />
          <Text style={styles.primaryText}>Primary</Text>
        </View>
      )}
    </View>

    <View style={styles.addressBody}>
      <Text style={styles.addressLine}>{item.address}</Text>
      <Text style={styles.cityLine}>{item.city}</Text>
    </View>

    <View style={styles.cardActions}>
      <TouchableOpacity style={styles.actionBtn}>
        <Edit2 size={16} color={colors.textSecondary} />
        <Text style={styles.actionText}>Edit</Text>
      </TouchableOpacity>
      {!item.isPrimary && (
        <TouchableOpacity style={styles.actionBtn}>
          <Trash2 size={16} color={colors.error} />
          <Text style={[styles.actionText, { color: colors.error }]}>Remove</Text>
        </TouchableOpacity>
      )}
    </View>
  </View>
);

const SavedAddressesScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Locations</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.container}>
        <FlatList
          data={ADDRESSES}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <AddressItem item={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.listTitle}>Registered Addresses</Text>
              <Text style={styles.listSub}>{ADDRESSES.length} locations linked to your account</Text>
            </View>
          }
        />

        <View style={styles.footer}>
          <TouchableOpacity style={styles.addBtn}>
            <Plus size={20} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={styles.addText}>Add New Location</Text>
          </TouchableOpacity>
        </View>
      </View>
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
  container: {
    flex: 1,
    backgroundColor: '#F8FBF9',
  },
  listContent: {
    padding: 24,
    paddingBottom: 100,
  },
  listHeader: {
    marginBottom: 24,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: colors.primary,
  },
  listSub: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '600',
    marginTop: 4,
  },
  addressCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: '#E8F5E9',
    shadowColor: '#1B5E20',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  primaryCard: {
    borderColor: colors.primary,
    backgroundColor: '#F3FBF6',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardName: {
    fontSize: 16,
    fontWeight: '900',
    color: colors.text,
  },
  cardType: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  primaryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(27, 94, 32, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(27, 94, 32, 0.1)',
  },
  primaryText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.primary,
    marginLeft: 4,
  },
  addressBody: {
    marginBottom: 16,
    paddingLeft: 58,
  },
  addressLine: {
    fontSize: 15,
    color: colors.text,
    lineHeight: 22,
    fontWeight: '600',
  },
  cityLine: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
    fontWeight: '700',
  },
  cardActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 16,
    paddingLeft: 58,
    gap: 20,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textSecondary,
    marginLeft: 6,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: 'rgba(248, 251, 249, 0.95)',
  },
  addBtn: {
    height: 60,
    backgroundColor: colors.primary,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  addText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
  },
});

export default SavedAddressesScreen;
