import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { CalendarCheck, MapPin, Clock, Fingerprint, History } from 'lucide-react-native';
import colors from '../../constants/colors';
import Card from '../../components/common/Card';

const DUMMY_ATTENDANCE = [
  { id: '1', date: '2026-03-28', checkIn: '09:00 AM', checkOut: '--:--', status: 'Present', location: 'Office' },
  { id: '2', date: '2026-03-27', checkIn: '09:12 AM', checkOut: '06:30 PM', status: 'Present', location: 'Field' },
  { id: '3', date: '2026-03-26', checkIn: '--:--', checkOut: '--:--', status: 'Absent', location: '-' },
];

const AttendanceScreen = () => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Fingerprint size={48} color={colors.primary} />
          <Text style={styles.headerTitle}>Mark Your Attendance</Text>
          <Text style={styles.timeLabel}>12:30 PM, March 28</Text>
        </View>

        <TouchableOpacity style={styles.checkInBtn}>
          <Text style={styles.checkInBtnText}>CHECK IN NOW</Text>
        </TouchableOpacity>

        <View style={styles.statsRow}>
          <Card style={styles.statBox}>
            <Text style={styles.statLabel}>Present</Text>
            <Text style={styles.statValue}>22</Text>
          </Card>
          <Card style={styles.statBox}>
            <Text style={styles.statLabel}>Late</Text>
            <Text style={styles.statValue}>02</Text>
          </Card>
          <Card style={styles.statBox}>
            <Text style={styles.statLabel}>Absent</Text>
            <Text style={styles.statValue}>01</Text>
          </Card>
        </View>

        <Text style={styles.sectionTitle}>Recent History</Text>
        {DUMMY_ATTENDANCE.map(item => (
          <Card key={item.id} style={styles.historyCard}>
            <View style={styles.historyHeader}>
              <Text style={styles.historyDate}>{item.date}</Text>
              <View style={styles.badge(item.status)}>
                <Text style={styles.badgeText(item.status)}>{item.status}</Text>
              </View>
            </View>
            <View style={styles.historyDetails}>
              <View style={styles.detailItem}>
                <Clock size={14} color="#5B7266" />
                <Text style={styles.detailText}>In: {item.checkIn}</Text>
              </View>
              <View style={styles.detailItem}>
                <Clock size={14} color="#5B7266" />
                <Text style={styles.detailText}>Out: {item.checkOut}</Text>
              </View>
              <View style={styles.detailItem}>
                <MapPin size={14} color="#5B7266" />
                <Text style={styles.detailText}>{item.location}</Text>
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDF5EF',
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: '#fff',
    borderRadius: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E0F2F1',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#1D2F26',
    marginTop: 16,
  },
  timeLabel: {
    fontSize: 14,
    color: '#5B7266',
    marginTop: 4,
    fontWeight: '600',
  },
  checkInBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  checkInBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statBox: {
    width: '31%',
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  statLabel: {
    fontSize: 11,
    color: '#5B7266',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '900',
    color: '#1D2F26',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2D4A3A',
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  historyCard: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  historyDate: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1D2F26',
  },
  badge: (status) => ({
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: status === 'Present' ? '#E8F5E9' : '#FFEBEE',
  }),
  badgeText: (status) => ({
    fontSize: 10,
    fontWeight: '800',
    color: status === 'Present' ? '#2E7D32' : '#C62828',
    textTransform: 'uppercase',
  }),
  historyDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 12,
    color: '#5B7266',
    marginLeft: 6,
    fontWeight: '600',
  },
});

export default AttendanceScreen;
