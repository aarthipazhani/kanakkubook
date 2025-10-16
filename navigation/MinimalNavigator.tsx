import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, TouchableOpacity, FlatList, TextInput, Alert, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';

const Tab = createBottomTabNavigator();

// Simple Expenses Screen
const ExpensesScreen = () => {
  const { transactions, getTotalExpenses, addTransaction, deleteTransaction } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  
  const expenses = transactions.filter(t => t.type === 'expense');

  const handleAdd = () => {
    if (!amount.trim() || !description.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    addTransaction({
      type: 'expense',
      amount: numAmount,
      description: description.trim(),
      date: new Date(),
    });

    setAmount('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Expenses</Text>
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
          <TouchableOpacity style={styles.submitButton} onPress={handleAdd}>
            <Text style={styles.buttonText}>Add</Text>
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
};

// Simple Income Screen
const IncomeScreen = () => {
  const { transactions, getTotalIncome, addTransaction, deleteTransaction } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  
  const income = transactions.filter(t => t.type === 'income');

  const handleAdd = () => {
    if (!amount.trim() || !description.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    addTransaction({
      type: 'income',
      amount: numAmount,
      description: description.trim(),
      date: new Date(),
    });

    setAmount('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: '#27ae60' }]}>
        <Text style={styles.title}>Income</Text>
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
          <TouchableOpacity style={styles.submitButton} onPress={handleAdd}>
            <Text style={styles.buttonText}>Add</Text>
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
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { padding: 20, backgroundColor: '#e74c3c' },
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
});

export default function MinimalNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Expenses" component={ExpensesScreen} />
        <Tab.Screen name="Income" component={IncomeScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
