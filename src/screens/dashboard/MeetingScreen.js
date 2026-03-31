import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Briefcase, Clock, MapPin, Video, Users, ChevronRight } from 'lucide-react-native';
import colors from '../../constants/colors';
import Card from '../../components/common/Card';

const DUMMY_MEETINGS = [
  { id: '1', title: 'Product Launch Planning', time: '10:00 AM', location: 'Conference Room A', type: 'In-person', attendees: 5 },
  { id: '2', title: 'Monthly Sales Review', time: '02:00 PM', location: 'Google Meet', type: 'Online', attendees: 12 },
  { id: '3', title: 'Customer Feedback Session', time: '04:30 PM', location: 'Client Office', type: 'In-person', attendees: 3 },
];

const MeetingScreen = () => {
  const renderMeetingCard = ({ item }) => (
    <Card style={styles.meetingCard}>
      <View style={styles.timeSection}>
        <Text style={styles.timeText}>{item.time}</Text>
        <View style={styles.typeBadge(item.type)}>
          <Text style={styles.typeText(item.type)}>{item.type}</Text>
        </View>
      </View>
      <View style={styles.contentSection}>
        <Text style={styles.meetingTitle}>{item.title}</Text>
        <View style={styles.infoRow}>
          {item.type === 'Online' ? <Video size={14} color="#607D8B" /> : <MapPin size={14} color="#607D8B" />}
          <Text style={styles.infoText}>{item.location}</Text>
        </View>
        <View style={styles.infoRow}>
          <Users size={14} color="#607D8B" />
          <Text style={styles.infoText}>{item.attendees} Attendees</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.arrowBtn}>
        <ChevronRight size={20} color="#CFD8DC" />
      </TouchableOpacity>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Briefcase size={28} color={colors.primary} />
        <Text style={styles.title}>Your Meetings</Text>
        <Text style={styles.dateLabel}>Today, 28th March</Text>
      </View>
      <FlatList
        data={DUMMY_MEETINGS}
        keyExtractor={item => item.id}
        renderItem={renderMeetingCard}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No meetings scheduled for today.</Text>
          </View>
        )}
      />
      <TouchableOpacity style={styles.fab}>
        <Briefcase size={24} color="#fff" />
      </TouchableOpacity>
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
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    alignItems: 'center',
    shadowColor: '#153526',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1D2F26',
    marginTop: 12,
  },
  dateLabel: {
    fontSize: 14,
    color: '#8BA194',
    marginTop: 4,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
    paddingTop: 24,
  },
  meetingCard: {
    flexDirection: 'row',
    padding: 16,
    marginBottom: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  timeSection: {
    alignItems: 'center',
    paddingRight: 16,
    borderRightWidth: 1,
    borderRightColor: '#F1F8F4',
    width: 85,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1D2F26',
    marginBottom: 8,
  },
  typeBadge: (type) => ({
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
    backgroundColor: type === 'Online' ? '#E1F5FE' : '#F3E5F5',
  }),
  typeText: (type) => ({
    fontSize: 9,
    fontWeight: '700',
    color: type === 'Online' ? '#0288D1' : '#7B1FA2',
    textTransform: 'uppercase',
  }),
  contentSection: {
    flex: 1,
    paddingLeft: 16,
  },
  meetingTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1D2F26',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 12,
    color: '#607D8B',
    marginLeft: 6,
    fontWeight: '500',
  },
  arrowBtn: {
    paddingLeft: 8,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
  },
});

export default MeetingScreen;
