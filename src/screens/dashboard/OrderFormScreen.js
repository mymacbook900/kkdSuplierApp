import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { ShoppingBag, ChevronRight, Plus, Minus, Trash2 } from 'lucide-react-native';
import colors from '../../constants/colors';
import Card from '../../components/common/Card';

const OrderFormScreen = ({ navigation }) => {
  const [customer, setCustomer] = useState('');
  const [items, setItems] = useState([
    { id: '1', name: 'Product A', qty: 1, price: 1200 },
    { id: '2', name: 'Product B', qty: 2, price: 500 },
  ]);

  const total = items.reduce((sum, item) => sum + (item.qty * item.price), 0);

  const updateQty = (id, delta) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
    ).filter(item => item.qty > 0));
  };

  const handleCreateOrder = () => {
    if (!customer) {
      Alert.alert('Incomplete', 'Please enter customer name');
      return;
    }
    Alert.alert('Success', 'Order created successfully!');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Customer Details</Text>
        <TextInput 
          style={styles.input}
          placeholder="Enter Customer Name"
          value={customer}
          onChangeText={setCustomer}
        />

        <View style={styles.itemsHeader}>
          <Text style={styles.sectionTitle}>Order Items</Text>
          <TouchableOpacity style={styles.addItemBtn}>
            <Plus size={16} color={colors.primary} />
            <Text style={styles.addItemText}>Add Item</Text>
          </TouchableOpacity>
        </View>

        {items.map(item => (
          <Card key={item.id} style={styles.itemCard}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>₹{item.price}</Text>
            </View>
            <View style={styles.qtyContainer}>
              <TouchableOpacity onPress={() => updateQty(item.id, -1)} style={styles.qtyBtn}>
                <Minus size={16} color={colors.textSecondary} />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{item.qty}</Text>
              <TouchableOpacity onPress={() => updateQty(item.id, 1)} style={styles.qtyBtn}>
                <Plus size={16} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </Card>
        ))}

        <View style={styles.summaryContainer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>₹{total}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax (18%)</Text>
            <Text style={styles.summaryValue}>₹{total * 0.18}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{total * 1.18}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleCreateOrder}>
          <ShoppingBag size={20} color="#fff" />
          <Text style={styles.submitBtnText}>Place Order</Text>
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
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2D4A3A',
    textTransform: 'uppercase',
    marginBottom: 8,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0F2F1',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 20,
    color: '#1D2F26',
  },
  itemsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  addItemBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addItemText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    marginLeft: 4,
  },
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1D2F26',
  },
  itemPrice: {
    fontSize: 14,
    color: '#5B7266',
    marginTop: 2,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F8F4',
    borderRadius: 8,
    padding: 4,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 6,
    shadowColor: '#153526',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  qtyText: {
    width: 30,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '800',
    color: '#1D2F26',
  },
  summaryContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E0F2F1',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#5B7266',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D2F26',
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F8F4',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2D4A3A',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.primary,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 24,
    marginBottom: 20,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    marginLeft: 8,
  },
});

export default OrderFormScreen;
