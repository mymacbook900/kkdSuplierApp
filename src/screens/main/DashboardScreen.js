import React, { useEffect, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { 
  IndianRupee, 
  Box, 
  Users, 
  TrendingUp, 
  BarChart2, 
  CheckCircle, 
  Clock,
  MapPin,
  ClipboardList,
  CircleAlert,
  CheckCheck,
  LifeBuoy,
  UsersRound,
  CalendarCheck,
  MessageCircleMore,
  Briefcase
} from 'lucide-react-native';

import Card from '../../components/common/Card';
import colors from '../../constants/colors';
import { summaryData } from '../../data/dummyData';
import { ComplaintAssistantModal, useComplaintFlowController } from '../../features/complaints';

const QUICK_ACTIONS = [
  { id: 'qa-1', label: 'Visit', icon: MapPin, color: '#2BA992' },
  { id: 'qa-2', label: 'Order', icon: ClipboardList, color: '#F28B82' },
  { id: 'qa-3', label: 'Complaint', icon: CircleAlert, color: '#E0A11B' },
  { id: 'qa-4', label: 'Commitment', icon: MessageCircleMore, color: '#F08A64' },
  { id: 'qa-5', label: 'Support', icon: LifeBuoy, color: '#E15B8F' },
  { id: 'qa-6', label: 'Meetings', icon: Briefcase, color: '#7A59D0' },
  { id: 'qa-7', label: 'Attendance', icon: CalendarCheck, color: '#7B6BD4' },
  { id: 'qa-8', label: 'Daily Report', icon: CheckCheck, color: '#67B86A' },
  { id: 'qa-9', label: 'Team', icon: UsersRound, color: '#7E5CBD' },
];


const formatToday = () => {
  const now = new Date();
  return now.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
};

const AnalyticsCard = ({ title, value, icon: IconComponent, color, onPress }) => (
  <TouchableOpacity 
    style={{ width: '48%' }} 
    onPress={onPress} 
    activeOpacity={0.7}
    disabled={!onPress}
  >
    <Card style={styles.analyticsCard}>
      <View style={[styles.analyticsIconContainer, { backgroundColor: `${color}1A` }]}>
        <IconComponent size={24} color={color} />
      </View>
      <View style={styles.analyticsCardContent}>
        <Text
          style={styles.analyticsCardValue}
          numberOfLines={1}
          adjustsFontSizeToFit={true}
          minimumFontScale={0.75}
        >
          {value}
        </Text>
        <Text style={styles.analyticsCardTitle}>{title}</Text>
      </View>
    </Card>
  </TouchableOpacity>
);

const SALES_SERIES = [62, 78, 54, 91, 73, 85, 67];
const SALES_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const AnimatedBar = ({ value, label, delay }) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: value,
      duration: 650,
      delay,
      useNativeDriver: false,
    }).start();
  }, [delay, progress, value]);

  const height = progress.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 110],
  });

  return (
    <View style={styles.barColumn}>
      <Text style={styles.barValue}>{value}</Text>
      <View style={styles.barTrack}>
        <Animated.View style={[styles.barFill, { height }]} />
      </View>
      <Text style={styles.barLabel}>{label}</Text>
    </View>
  );
};

const DashboardScreen = () => {
  const navigation = useNavigation();
  const { items: orders } = useSelector((state) => state.orders);
  const notifications = useSelector((state) => state.notifications.items);
  const complaintFlow = useComplaintFlowController();

  const latestNotice = [...notifications].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )[0];
  const todayLabel = formatToday();
  const weeklySales = useMemo(() => SALES_SERIES, []);

  const handleQuickActionPress = (action) => {
    switch (action.id) {
      case 'qa-1': navigation.navigate('Visit'); break;
      case 'qa-2': navigation.navigate('OrderAction'); break;
      case 'qa-3': complaintFlow.openFlow(); break;
      case 'qa-4': navigation.navigate('Commitment'); break;
      case 'qa-5': navigation.navigate('Support'); break;
      case 'qa-6': navigation.navigate('Meetings'); break;
      case 'qa-7': navigation.navigate('Attendance'); break;
      case 'qa-8': navigation.navigate('DailyReport'); break;
      case 'qa-9': navigation.navigate('Team'); break;
      default: break;
    }
  };

  return (
    <View style={styles.screenRoot}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroCard}>
          <View style={styles.heroGlowA} />
          <View style={styles.heroGlowB} />
          <View style={styles.heroHeaderRow}>
            <View>
              <Text style={styles.heroEyebrow}>Executive Dashboard</Text>
              <Text style={styles.screenTitle}>Dashboard</Text>
              <Text style={styles.heroDate}>{todayLabel}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Access</Text>

        <View style={styles.quickActionGrid}>
          {QUICK_ACTIONS.map((item) => {
            const IconComponent = item.icon;
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.quickActionCard}
                activeOpacity={0.85}
                onPress={() => handleQuickActionPress(item)}
              >
                <View style={[styles.quickActionTopLine, { backgroundColor: item.color }]} />
                <View style={[styles.quickActionIconWrap, { backgroundColor: `${item.color}20` }]}> 
                  <IconComponent size={18} color={item.color} />
                </View>
                <Text style={styles.quickActionLabel}>{item.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Admin Board</Text>
        <View style={styles.noticeBoardFrame}>
          <View style={styles.noticeBoardInner}>
            <View style={styles.chalkDustLayer} />
            <Text style={styles.noticeBoardTitle}>Admin Notice Board</Text>
            <Text style={styles.noticeBoardText}>
              {latestNotice?.message || 'No notice available right now.'}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Performance</Text>
        <View style={styles.overviewContainer}>
          <AnalyticsCard
            title="Total Revenue"
            value={summaryData.totalRevenue.replace('₹ ', 'Rs.').replace('₹', 'Rs.')}
            icon={IndianRupee}
            color={colors.orange}
            onPress={() => {}}
          />
          <AnalyticsCard
            title="Total Orders"
            value={summaryData.totalOrders.toString()}
            icon={Box}
            color={colors.accent}
            onPress={() => navigation.navigate('Orders')}
          />
          <AnalyticsCard
            title="Active Customers"
            value={summaryData.activeCustomers.toString()}
            icon={Users}
            color="#1976D2"
            onPress={() => {}}
          />
          <AnalyticsCard
            title="In Stock"
            value={summaryData.productsInStock.toString()}
            icon={TrendingUp}
            color={colors.success}
            onPress={() => navigation.navigate('Home')}
          />
        </View>

        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Sales Summary</Text>
          <View style={styles.chartMetaRow}>
            <View style={styles.chartMetaBox}>
              <Text style={styles.chartMetaLabel}>Peak Day</Text>
              <Text style={styles.chartMetaValue}>Thu</Text>
            </View>
            <View style={styles.chartMetaDivider} />
            <View style={styles.chartMetaBox}>
              <Text style={styles.chartMetaLabel}>Avg. Score</Text>
              <Text style={styles.chartMetaValue}>
                {Math.round(weeklySales.reduce((sum, item) => sum + item, 0) / weeklySales.length)}
              </Text>
            </View>
            <View style={styles.chartMetaDivider} />
            <View style={styles.chartMetaBox}>
              <Text style={styles.chartMetaLabel}>Trend</Text>
              <View style={styles.chartTrendRow}>
                <BarChart2 size={14} color={colors.success} />
                <Text style={styles.chartTrendText}>+12%</Text>
              </View>
            </View>
          </View>

          <View style={styles.barChartWrap}>
            {weeklySales.map((value, index) => (
              <AnimatedBar
                key={SALES_LABELS[index]}
                value={value}
                label={SALES_LABELS[index]}
                delay={index * 80}
              />
            ))}
          </View>
        </Card>

        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Recent Orders</Text>
          {orders.slice(0, 3).map((order) => {
            const statusIcon = order.status === 'Delivered' ? CheckCircle : Clock;
            const statusColor = order.status === 'Delivered' ? colors.success : colors.accent;
            return (
              <TouchableOpacity 
                key={order.id} 
                style={styles.activityItem}
                onPress={() => navigation.navigate('Orders', { screen: 'OrderDetails', params: { orderId: order.id } })}
              >
                <View style={[styles.orderStatusDot, { backgroundColor: `${statusColor}22` }]}> 
                  {statusIcon === CheckCircle ? (
                    <CheckCircle size={15} color={statusColor} />
                  ) : (
                    <Clock size={15} color={statusColor} />
                  )}
                </View>
                <View style={styles.activityTextBlock}>
                  <Text style={styles.activityText}>{order.id}</Text>
                  <Text style={styles.activitySubText}>{order.customerName} - ₹{order.total}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </Card>
      </ScrollView>

      <ComplaintAssistantModal controller={complaintFlow} />
    </View>
  );
};
const styles = StyleSheet.create({
  screenRoot: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#EDF5EF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: '#0C5A24',
    borderRadius: 22,
    padding: 18,
    marginBottom: 18,
    overflow: 'hidden',
    shadowColor: '#073016',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.32,
    shadowRadius: 14,
    elevation: 10,
  },
  heroGlowA: {
    position: 'absolute',
    top: -40,
    right: -20,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(113, 255, 174, 0.18)',
  },
  heroGlowB: {
    position: 'absolute',
    bottom: -55,
    left: -30,
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255, 226, 150, 0.12)',
  },
  heroHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  heroEyebrow: {
    color: '#C3F4CE',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    marginTop: 4,
    letterSpacing: 0.6,
  },
  heroDate: {
    marginTop: 6,
    color: '#D5F3DC',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.7,
    color: '#2D4A3A',
    textTransform: 'uppercase',
    marginBottom: 10,
    marginTop: 6,
  },
  quickActionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  quickActionCard: {
    width: '31.5%',
    backgroundColor: colors.card,
    borderWidth: 1.2,
    borderColor: '#DDE9E0',
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 6,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#153526',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  quickActionTopLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  quickActionIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#273A31',
    textAlign: 'center',
  },
  noticeBoardFrame: {
    marginBottom: 16,
    borderRadius: 20,
    padding: 10,
    backgroundColor: '#C6D2D8',
    borderWidth: 3,
    borderColor: '#A2B4BC',
    shadowColor: '#36444A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  noticeBoardInner: {
    minHeight: 210,
    borderRadius: 12,
    backgroundColor: '#0E6B29',
    borderWidth: 2,
    borderColor: '#2B8940',
    paddingHorizontal: 18,
    paddingVertical: 22,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  chalkDustLayer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 10,
  },
  noticeBoardTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#F2FBF4',
    marginBottom: 16,
    textAlign: 'center',
    letterSpacing: 0.6,
    fontFamily: 'serif',
    textShadowColor: 'rgba(243, 255, 245, 0.45)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  noticeBoardText: {
    fontSize: 22,
    color: '#F8FFF9',
    textAlign: 'center',
    lineHeight: 34,
    fontStyle: 'italic',
    fontWeight: '600',
    letterSpacing: 0.9,
    fontFamily: 'serif',
    textShadowColor: 'rgba(250, 255, 251, 0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    paddingHorizontal: 8,
  },
  overviewContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  analyticsCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    marginBottom: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E4EFE7',
  },
  analyticsIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  analyticsCardContent: {
    flex: 1,
    minWidth: 0,
  },
  analyticsCardValue: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1D2F26',
    lineHeight: 24,
    includeFontPadding: false,
    flexShrink: 1,
  },
  analyticsCardTitle: {
    fontSize: 12,
    color: '#5B7266',
    fontWeight: '600',
    marginTop: 4,
  },
  chartCard: {
    marginBottom: 16,
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DFECE2',
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#20362B',
    marginBottom: 14,
  },
  chartPlaceholder: {
    height: 180,
    backgroundColor: '#F4FAF5',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartMetaRow: {
    marginTop: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2ECE6',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#F7FCF8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chartMetaBox: {
    flex: 1,
    alignItems: 'center',
  },
  chartMetaDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#DDE7E0',
  },
  chartMetaLabel: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: colors.textSecondary,
  },
  chartMetaValue: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '900',
    color: '#1C3F2A',
  },
  chartTrendRow: {
    marginTop: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chartTrendText: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: '800',
    color: colors.success,
  },
  barChartWrap: {
    borderWidth: 1,
    borderColor: '#E3ECE6',
    borderRadius: 14,
    backgroundColor: '#FAFCFB',
    paddingHorizontal: 10,
    paddingTop: 14,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
  },
  barValue: {
    fontSize: 10,
    fontWeight: '800',
    color: '#38604B',
    marginBottom: 6,
  },
  barTrack: {
    width: 22,
    height: 112,
    borderRadius: 12,
    backgroundColor: '#E7F1EA',
    overflow: 'hidden',
    justifyContent: 'flex-end',
    borderWidth: 1,
    borderColor: '#D7E4DB',
  },
  barFill: {
    width: '100%',
    borderRadius: 12,
    backgroundColor: colors.primary,
  },
  barLabel: {
    marginTop: 7,
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F8F4',
  },
  orderStatusDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityTextBlock: {
    marginLeft: 10,
    flex: 1,
  },
  activityText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1D3127',
  },
  activitySubText: {
    marginTop: 2,
    fontSize: 12,
    color: '#60776B',
  },
});

export default DashboardScreen;
