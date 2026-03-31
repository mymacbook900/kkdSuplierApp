import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { MapPin, Calendar, Clock, Plus, ChevronRight } from 'lucide-react-native';
import colors from '../../constants/colors';
import Card from '../../components/common/Card';

const DUMMY_VISITS = [
  { id: '1', customer: 'Lakshya Raj Enterprises', address: 'Jaipur, Rajasthan', date: '2026-03-28', status: 'Completed', type: 'Sales' },
  { id: '2', customer: 'Global Solutions', address: 'Delhi, NCR', date: '2026-03-28', status: 'Ongoing', type: 'Support' },
  { id: '3', customer: 'Ankit Traders', address: 'Mumbai, Maharashtra', date: '2026-03-29', status: 'Scheduled', type: 'Review' },
];

const VisitScreen = () => {
  const renderVisitCard = ({ item }) => (
    <Card style={styles.visitCard}>
      <View style={styles.cardHeader}>
        <View style={styles.statusBadge(item.status)}>
          <Text style={styles.statusText(item.status)}>{item.status}</Text>
        </View>
        <Text style={styles.visitType}>{item.type}</Text>
      </View>
      
      <Text style={styles.customerName}>{item.customer}</Text>
      
      <View style={styles.infoRow}>
        <MapPin size={14} color={colors.textSecondary} />
        <Text style={styles.infoText}>{item.address}</Text>
      </View>
      
      <View style={styles.footerRow}>
        <View style={styles.infoRow}>
          <Calendar size={14} color={colors.textSecondary} />
          <Text style={styles.infoText}>{item.date}</Text>
        </View>
        <TouchableOpacity style={styles.detailsBtn}>
          <Text style={styles.detailsBtnText}>View Details</Text>
          <ChevronRight size={16} color={colors.primary} />
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Customer Visits</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={20} color="#fff" />
          <Text style={styles.addButtonText}>Plan Visit</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={DUMMY_VISITS}
        keyExtractor={(item) => item.id}
        renderItem={renderVisitCard}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0F2F1',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2D4A3A',
  },
  addButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 4,
  },
  listContent: {
    padding: 16,
  },
  visitCard: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#fff',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusBadge: (status) => ({
    backgroundColor: status === 'Completed' ? '#E8F5E9' : status === 'Ongoing' ? '#FFF3E0' : '#E3F2FD',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  }),
  statusText: (status) => ({
    fontSize: 10,
    fontWeight: '700',
    color: status === 'Completed' ? '#2E7D32' : status === 'Ongoing' ? '#EF6C00' : '#1565C0',
    textTransform: 'uppercase',
  }),
  visitType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5B7266',
  },
  customerName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1D2F26',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 12,
    color: '#5B7266',
    marginLeft: 6,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F8F4',
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailsBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
    marginRight: 4,
  },
});

export default VisitScreen;
