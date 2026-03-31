import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { CheckCheck, MessageSquare, IndianRupee, MapPin, Send } from 'lucide-react-native';
import colors from '../../constants/colors';
import Card from '../../components/common/Card';

const DailyReportScreen = () => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <CheckCheck size={32} color={colors.primary} />
          <Text style={styles.headerTitle}>Work Done Today</Text>
          <Text style={styles.headerSubtitle}>Summarize your daily activities</Text>
        </View>

        <View style={styles.statsGrid}>
          <Card style={styles.statItem}>
            <View style={[styles.iconBox, { backgroundColor: '#E3F2FD' }]}>
              <MapPin size={20} color="#1565C0" />
            </View>
            <Text style={styles.statLabel}>Visits</Text>
            <Text style={styles.statValue}>12</Text>
          </Card>
          <Card style={styles.statItem}>
            <View style={[styles.iconBox, { backgroundColor: '#FFF3E0' }]}>
              <IndianRupee size={20} color="#EF6C00" />
            </View>
            <Text style={styles.statLabel}>Sales</Text>
            <Text style={styles.statValue}>₹45k</Text>
          </Card>
        </View>

        <Text style={styles.sectionTitle}>Main Activities</Text>
        <TextInput 
          style={styles.textArea}
          placeholder="What did you achieve today?"
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />

        <Text style={styles.sectionTitle}>Key Challenges</Text>
        <TextInput 
          style={styles.textAreaSmall}
          placeholder="Any hurdles you faced?"
          multiline
          numberOfLines={3}
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.submitBtn}>
          <Send size={18} color="#fff" />
          <Text style={styles.submitBtnText}>Submit Daily Report</Text>
        </TouchableOpacity>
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
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 20,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0F2F1',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1D2F26',
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#5B7266',
    marginTop: 4,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statItem: {
    width: '48%',
    padding: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statLabel: {
    fontSize: 12,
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
    fontSize: 14,
    fontWeight: '800',
    color: '#2D4A3A',
    marginBottom: 8,
    marginTop: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textArea: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0F2F1',
    borderRadius: 16,
    padding: 16,
    fontSize: 15,
    marginBottom: 20,
    minHeight: 120,
    color: '#1D2F26',
  },
  textAreaSmall: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0F2F1',
    borderRadius: 16,
    padding: 16,
    fontSize: 15,
    marginBottom: 24,
    minHeight: 80,
    color: '#1D2F26',
  },
  submitBtn: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 30,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    marginLeft: 10,
  },
});

export default DailyReportScreen;
