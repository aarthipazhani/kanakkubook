import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Transaction } from '../types';
import { RootStackParamList } from '../navigation/AppNavigator';
import BalanceSummary from '../components/BalanceSummary';

type IncomeListNavigationProp = StackNavigationProp<RootStackParamList>;

const IncomeListScreen: React.FC = () => {
  const navigation = useNavigation<IncomeListNavigationProp>();
  const { transactions, deleteTransaction, getTotalIncome } = useApp();

  const incomeItems = transactions.filter(transaction => transaction.type === 'income');

  const handleDeleteIncome = (id: string, description: string) => {
    Alert.alert(
      'Delete Income',
      `Are you sure you want to delete "${description}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteTransaction(id) },
      ]
    );
  };

  const renderIncomeItem = ({ item }: { item: Transaction }) => (
    <View style={styles.incomeItem}>
      <View style={styles.incomeInfo}>
        <Text style={styles.incomeDescription}>{item.description}</Text>
        <Text style={styles.incomeDate}>
          {item.date.toLocaleDateString()}
        </Text>
      </View>
      <View style={styles.incomeActions}>
        <Text style={styles.incomeAmount}>₹{item.amount.toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteIncome(item.id, item.description)}
        >
          <Ionicons name="trash-outline" size={20} color="#e74c3c" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <BalanceSummary />
      <View style={styles.header}>
        <Text style={styles.totalText}>Total Income: ₹{getTotalIncome().toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddIncome')}
        >
          <Ionicons name="add" size={24} color="#fff" />
          <Text style={styles.addButtonText}>Add Income</Text>
        </TouchableOpacity>
      </View>

      {incomeItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="wallet-outline" size={64} color="#bdc3c7" />
          <Text style={styles.emptyText}>No income yet</Text>
          <Text style={styles.emptySubText}>Tap "Add Income" to get started</Text>
        </View>
      ) : (
        <FlatList
          data={incomeItems}
          keyExtractor={(item) => item.id}
          renderItem={renderIncomeItem}
          style={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 15,
  },
  addButton: {
    backgroundColor: '#27ae60',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  list: {
    flex: 1,
  },
  incomeItem: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  incomeInfo: {
    flex: 1,
  },
  incomeDescription: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  incomeDate: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  incomeActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  incomeAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
    marginRight: 12,
  },
  deleteButton: {
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#7f8c8d',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 16,
    color: '#95a5a6',
    textAlign: 'center',
  },
});

export default IncomeListScreen;
