import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { MessageCircleMore, Clock, Calendar, CheckCircle2 } from 'lucide-react-native';
import colors from '../../constants/colors';
import Card from '../../components/common/Card';

const DUMMY_COMMITMENTS = [
  { id: '1', customer: 'Lakshya Raj Enterprises', commitment: 'Deliver 500 units of Product A by 30th March', date: '2026-03-28', status: 'Pending' },
  { id: '2', customer: 'Global Solutions', commitment: 'Provide 10% discount on next order', date: '2026-03-27', status: 'Fulfilled' },
  { id: '3', customer: 'Ankit Traders', commitment: 'Meeting for annual contract renewal', date: '2026-03-28', status: 'In-Progress' },
];

const CommitmentScreen = () => {
  const renderItem = ({ item }) => (
    <Card style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.statusBadge(item.status)}>
          <Text style={styles.statusText(item.status)}>{item.status}</Text>
        </View>
        <Text style={styles.dateText}>{item.date}</Text>
      </View>
      <Text style={styles.customerName}>{item.customer}</Text>
      <View style={styles.commitmentContainer}>
        <MessageCircleMore size={16} color={colors.primary} style={styles.icon} />
        <Text style={styles.commitmentText}>{item.commitment}</Text>
      </View>
      {item.status !== 'Fulfilled' && (
        <TouchableOpacity style={styles.fulfillBtn}>
          <CheckCircle2 size={16} color="#fff" />
          <Text style={styles.fulfillBtnText}>Mark as Fulfilled</Text>
        </TouchableOpacity>
      )}
    </Card>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={DUMMY_COMMITMENTS}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <Text style={styles.title}>Commitments</Text>
            <Text style={styles.subtitle}>Track your promises to customers</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDF5EF',
  },
  listContent: {
    padding: 16,
  },
  header: {
    marginBottom: 20,
    marginTop: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1D2F26',
  },
  subtitle: {
    fontSize: 14,
    color: '#5B7266',
    marginTop: 4,
  },
  card: {
    padding: 16,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusBadge: (status) => ({
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: status === 'Fulfilled' ? '#E8F5E9' : status === 'Pending' ? '#FFF3E0' : '#E3F2FD',
  }),
  statusText: (status) => ({
    fontSize: 10,
    fontWeight: '800',
    color: status === 'Fulfilled' ? '#2E7D32' : status === 'Pending' ? '#EF6C00' : '#1565C0',
    textTransform: 'uppercase',
  }),
  dateText: {
    fontSize: 12,
    color: '#8BA194',
    fontWeight: '600',
  },
  customerName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1D2F26',
    marginBottom: 8,
  },
  commitmentContainer: {
    flexDirection: 'row',
    backgroundColor: '#F7FCF8',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8F5E9',
    marginBottom: 14,
  },
  icon: {
    marginTop: 2,
    marginRight: 10,
  },
  commitmentText: {
    flex: 1,
    fontSize: 14,
    color: '#38604B',
    lineHeight: 20,
    fontWeight: '500',
  },
  fulfillBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fulfillBtnText: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 8,
    fontSize: 14,
  },
});

export default CommitmentScreen;
