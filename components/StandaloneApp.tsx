import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, TextInput, Alert, StyleSheet } from 'react-native';

interface Transaction {
  id: string;
  type: 'expense' | 'income';
  amount: number;
  description: string;
  date: Date;
}

export default function StandaloneApp() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentTab, setCurrentTab] = useState('expenses');
  const [showForm, setShowForm] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const expenses = transactions.filter(t => t.type === 'expense');
  const income = transactions.filter(t => t.type === 'income');

  const getTotalExpenses = () => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  };

  const getTotalIncome = () => {
    return income.reduce((total, inc) => total + inc.amount, 0);
  };

  const addTransaction = (type: 'expense' | 'income') => {
    if (!amount.trim() || !description.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type,
      amount: numAmount,
      description: description.trim(),
      date: new Date(),
    };

    setTransactions(prev => [...prev, newTransaction]);
    setAmount('');
    setDescription('');
    setShowForm(false);
    Alert.alert('Success', `${type === 'expense' ? 'Expense' : 'Income'} added!`);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const renderExpenses = () => (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: '#e74c3c' }]}>
        <Text style={styles.title}>💸 Expenses</Text>
        <Text style={styles.total}>Total: ₹{getTotalExpenses().toFixed(2)}</Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => setShowForm(!showForm)}
        >
          <Text style={styles.buttonText}>
            {showForm ? 'Cancel' : 'Add Expense'}
          </Text>
        </TouchableOpacity>
      </View>

      {showForm && (
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Amount"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
          />
          <TouchableOpacity 
            style={styles.submitButton} 
            onPress={() => addTransaction('expense')}
          >
            <Text style={styles.buttonText}>Add Expense</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.desc}>{item.description}</Text>
              <Text style={styles.amt}>₹{item.amount.toFixed(2)}</Text>
            </View>
            <TouchableOpacity 
              style={styles.deleteBtn}
              onPress={() => deleteTransaction(item.id)}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No expenses yet</Text>}
      />
    </View>
  );

  const renderIncome = () => (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: '#27ae60' }]}>
        <Text style={styles.title}>💰 Income</Text>
        <Text style={styles.total}>Total: ₹{getTotalIncome().toFixed(2)}</Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => setShowForm(!showForm)}
        >
          <Text style={styles.buttonText}>
            {showForm ? 'Cancel' : 'Add Income'}
          </Text>
        </TouchableOpacity>
      </View>

      {showForm && (
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Amount"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
          />
          <TouchableOpacity 
            style={styles.submitButton} 
            onPress={() => addTransaction('income')}
          >
            <Text style={styles.buttonText}>Add Income</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={income}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.desc}>{item.description}</Text>
              <Text style={styles.amt}>₹{item.amount.toFixed(2)}</Text>
            </View>
            <TouchableOpacity 
              style={styles.deleteBtn}
              onPress={() => deleteTransaction(item.id)}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No income yet</Text>}
      />
    </View>
  );

  return (
    <View style={styles.mainContainer}>
      {currentTab === 'expenses' ? renderExpenses() : renderIncome()}
      
      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={[styles.tab, currentTab === 'expenses' && styles.activeTab]}
          onPress={() => {
            setCurrentTab('expenses');
            setShowForm(false);
            setAmount('');
            setDescription('');
          }}
        >
          <Text style={[styles.tabText, currentTab === 'expenses' && styles.activeTabText]}>
            Expenses
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, currentTab === 'income' && styles.activeTab]}
          onPress={() => {
            setCurrentTab('income');
            setShowForm(false);
            setAmount('');
            setDescription('');
          }}
        >
          <Text style={[styles.tabText, currentTab === 'income' && styles.activeTabText]}>
            Income
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1 },
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  total: { fontSize: 18, color: '#fff', marginBottom: 10 },
  button: { backgroundColor: '#fff', padding: 10, borderRadius: 5, alignItems: 'center' },
  buttonText: { color: '#333', fontWeight: 'bold' },
  form: { backgroundColor: '#fff', padding: 15, margin: 10, borderRadius: 5 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10, borderRadius: 5 },
  submitButton: { backgroundColor: '#3498db', padding: 10, borderRadius: 5, alignItems: 'center' },
  item: { backgroundColor: '#fff', padding: 15, margin: 10, borderRadius: 5, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  desc: { fontSize: 16, fontWeight: '500' },
  amt: { fontSize: 16, fontWeight: 'bold', color: '#e74c3c' },
  deleteBtn: { backgroundColor: '#e74c3c', padding: 8, borderRadius: 5 },
  deleteText: { color: '#fff', fontSize: 12 },
  empty: { textAlign: 'center', marginTop: 50, color: '#666' },
  tabBar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#ddd' },
  tab: { flex: 1, padding: 15, alignItems: 'center' },
  activeTab: { backgroundColor: '#e74c3c' },
  tabText: { color: '#666', fontWeight: 'bold' },
  activeTabText: { color: '#fff' },
});
