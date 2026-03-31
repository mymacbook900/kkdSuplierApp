import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { LifeBuoy, AlertCircle, Clock, ChevronRight, MessageSquareOff } from 'lucide-react-native';
import colors from '../../constants/colors';
import Card from '../../components/common/Card';

const DUMMY_TICKETS = [
  { id: 'TIC-001', subject: 'Billing Discrepancy', status: 'Open', priority: 'High', date: '2026-03-27' },
  { id: 'TIC-002', subject: 'Product Damage in Transit', status: 'Closed', priority: 'Medium', date: '2026-03-26' },
  { id: 'TIC-003', subject: 'Technical Issue with Mobile App', status: 'Pending', priority: 'Low', date: '2026-03-25' },
];

const SupportScreen = () => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return '#E53935';
      case 'Medium': return '#FB8C00';
      case 'Low': return '#43A047';
      default: return colors.textSecondary;
    }
  };

  const renderTicketItem = ({ item }) => (
    <Card style={styles.ticketCard}>
      <View style={styles.cardHeader}>
        <Text style={styles.ticketId}>{item.id}</Text>
        <View style={[styles.priorityBadge, { backgroundColor: `${getPriorityColor(item.priority)}1A` }]}>
          <Text style={[styles.priorityText, { color: getPriorityColor(item.priority) }]}>{item.priority}</Text>
        </View>
      </View>
      <Text style={styles.subjectText}>{item.subject}</Text>
      <View style={styles.cardFooter}>
        <View style={styles.statusRow}>
          <View style={styles.dot(item.status)} />
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
        <Text style={styles.dateText}>{item.date}</Text>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={DUMMY_TICKETS}
        keyExtractor={item => item.id}
        renderItem={renderTicketItem}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <LifeBuoy size={32} color={colors.primary} />
              <View style={styles.headerInfo}>
                <Text style={styles.title}>Support Center</Text>
                <Text style={styles.subtitle}>2 active tickets found</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.newTicketBtn}>
              <Text style={styles.newTicketBtnText}>Raise a New Ticket</Text>
            </TouchableOpacity>
            <Text style={styles.sectionTitle}>Recent Tickets</Text>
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
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0F2F1',
  },
  headerInfo: {
    marginLeft: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1D2F26',
  },
  subtitle: {
    fontSize: 14,
    color: '#5B7266',
    marginTop: 2,
  },
  newTicketBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  newTicketBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2D4A3A',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  ticketCard: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  ticketId: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8BA194',
    letterSpacing: 0.5,
  },
  priorityBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  subjectText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1D2F26',
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F8F4',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: (status) => ({
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: status === 'Open' ? '#2196F3' : status === 'Closed' ? '#4CAF50' : '#FFC107',
    marginRight: 8,
  }),
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#38604B',
  },
  dateText: {
    fontSize: 12,
    color: '#8BA194',
    fontWeight: '500',
  },
});

export default SupportScreen;
