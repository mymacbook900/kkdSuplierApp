import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Linking,
} from 'react-native';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  MessageCircle,
  MapPin,
  User,
  Wallet,
  Calendar,
  Package,
  Clock,
  Truck,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react-native';

import colors from '../../constants/colors';

const StatusStep = ({ icon: Icon, title, date, isCompleted, isCurrent }) => (
  <View style={styles.stepRow}>
    <View style={styles.stepLineCol}>
      <View style={[styles.stepDot, isCompleted ? styles.dotCompleted : isCurrent ? styles.dotCurrent : styles.dotPending]}>
        {isCompleted ? <CheckCircle2 size={14} color="#FFF" /> : <Icon size={14} color={isCurrent ? colors.primary : '#999'} />}
      </View>
      <View style={[styles.connector, isCompleted && styles.connectorCompleted]} />
    </View>
    <View style={styles.stepContent}>
      <Text style={[styles.stepTitle, isCurrent && styles.stepTitleCurrent]}>{title}</Text>
      <Text style={styles.stepDate}>{date}</Text>
    </View>
  </View>
);

const OrderDetailsScreen = ({ route, navigation }) => {
  const order = route.params?.order;

  const safeOrder = useMemo(() => ({
    id: order?.id || 'ORD-9821',
    status: order?.status || 'Processing',
    customerName: order?.customerName || 'Agri Traders Pvt Ltd',
    date: order?.date || '2026-03-26T10:00:00Z',
    total: Number(order?.total) || 12450.00,
    items: Number(order?.items) || 3,
    paymentMethod: order?.paymentMethod || 'Bank Transfer',
    address: 'Plot 42, Sanwer Industrial Area, Sector B, Indore, MP',
  }), [order]);

  const steps = [
    { title: 'Order Placed', date: '26 Mar, 10:20 AM', icon: Clock, completed: true },
    { title: 'Payment Confirmed', date: '26 Mar, 10:45 AM', icon: Wallet, completed: true, current: true },
    { title: 'Shipped from Hub', date: 'Expected 27 Mar', icon: Package, completed: false },
    { title: 'Delivered', date: 'Expected 28 Mar', icon: Truck, completed: false },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Summary</Text>
        <TouchableOpacity style={styles.helpBtn} onPress={() => Linking.openURL('https://wa.me/917314040404')}>
          <MessageCircle size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.topCard}>
          <View style={styles.idRow}>
            <View>
              <Text style={styles.orderIdLabel}>Order Identification</Text>
              <Text style={styles.orderIdValue}>#{safeOrder.id}</Text>
            </View>
            <View style={styles.statusPill}>
              <Text style={styles.statusPillText}>{safeOrder.status}</Text>
            </View>
          </View>
          
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Grand Total</Text>
            <Text style={styles.totalValue}>₹{safeOrder.total.toLocaleString('en-IN')}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Progress</Text>
          <View style={styles.timelineCard}>
            {steps.map((step, idx) => (
              <StatusStep 
                key={step.title}
                icon={step.icon}
                title={step.title}
                date={step.date}
                isCompleted={step.completed}
                isCurrent={step.current}
                isLast={idx === steps.length - 1}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Business Entities</Text>
          <View style={styles.infoBlock}>
            <View style={styles.infoRow}>
              <View style={[styles.infoIconBox, { backgroundColor: '#E3F2FD' }]}>
                <User size={18} color="#1565C0" />
              </View>
              <View style={styles.infoTextCol}>
                <Text style={styles.infoLabel}>Ordering Party</Text>
                <Text style={styles.infoValue}>{safeOrder.customerName}</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <View style={[styles.infoIconBox, { backgroundColor: '#FFF3E0' }]}>
                <MapPin size={18} color="#E65100" />
              </View>
              <View style={styles.infoTextCol}>
                <Text style={styles.infoLabel}>Delivery Warehouse</Text>
                <Text style={styles.infoValue}>{safeOrder.address}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Procured Items</Text>
          <View style={styles.itemsBlock}>
            {[1, 2].map((_, idx) => (
              <View key={idx} style={styles.itemCard}>
                <View style={styles.itemImagePlaceholder}>
                  <Package size={24} color={colors.primary} />
                </View>
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>Narmada King Seed - 20kg</Text>
                  <Text style={styles.itemSubName}>HSN: 1209 • SKU: KKD-921</Text>
                  <View style={styles.itemPriceRow}>
                    <Text style={styles.itemQty}>Qty: 50 Units</Text>
                    <Text style={styles.itemPrice}>₹2,450.00</Text>
                  </View>
                </View>
              </View>
            ))}
            <TouchableOpacity style={styles.viewAllItems}>
              <Text style={styles.viewAllText}>View All {safeOrder.items} Items</Text>
              <ChevronRight size={16} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.actionSection}>
          <TouchableOpacity style={styles.primaryAction}>
            <Download size={20} color="#FFF" />
            <Text style={styles.primaryActionText}>Download Tax Invoice</Text>
          </TouchableOpacity>
          <View style={styles.secondaryActions}>
            <TouchableOpacity style={styles.secondaryAction}>
              <MessageCircle size={18} color={colors.primary} />
              <Text style={styles.secondaryActionText}>Order Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.secondaryAction, { backgroundColor: '#FFF1F1', borderColor: '#FFE0E0' }]}>
              <Text style={[styles.secondaryActionText, { color: colors.error }]}>Raise Issue</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF',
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
  helpBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#F8FBF9',
  },
  scrollContent: {
    padding: 20,
  },
  topCard: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 10,
  },
  idRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  orderIdLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  orderIdValue: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: '900',
    marginTop: 4,
  },
  statusPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  statusPillText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontWeight: '700',
  },
  totalValue: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '900',
  },
  section: {
    marginBottom: 26,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: 4,
  },
  timelineCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  stepRow: {
    flexDirection: 'row',
  },
  stepLineCol: {
    alignItems: 'center',
    width: 30,
    marginRight: 16,
  },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    borderWidth: 2,
  },
  dotCompleted: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dotCurrent: {
    backgroundColor: '#FFF',
    borderColor: colors.primary,
  },
  dotPending: {
    backgroundColor: '#F5F5F5',
    borderColor: '#E0E0E0',
  },
  connector: {
    width: 2,
    height: 40,
    backgroundColor: '#E0E0E0',
    marginVertical: 4,
  },
  connectorCompleted: {
    backgroundColor: colors.primary,
  },
  stepContent: {
    flex: 1,
    paddingTop: 2,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#999',
  },
  stepTitleCurrent: {
    color: colors.text,
    fontWeight: '800',
  },
  stepDate: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
    fontWeight: '600',
  },
  infoBlock: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  infoTextCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  infoValue: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '700',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginVertical: 16,
  },
  itemsBlock: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8F5E9',
    overflow: 'hidden',
  },
  itemCard: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  itemImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#F0F7F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.text,
  },
  itemSubName: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
    fontWeight: '700',
  },
  itemPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  itemQty: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '700',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '900',
    color: colors.primary,
  },
  viewAllItems: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    backgroundColor: '#F9FFF9',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.primary,
    marginRight: 6,
  },
  actionSection: {
    marginTop: 10,
    gap: 12,
  },
  primaryAction: {
    backgroundColor: colors.primary,
    height: 60,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  primaryActionText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '900',
    marginLeft: 10,
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryAction: {
    flex: 1,
    height: 54,
    backgroundColor: '#FFF',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  secondaryActionText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.primary,
    marginLeft: 8,
  },
});

export default OrderDetailsScreen;
