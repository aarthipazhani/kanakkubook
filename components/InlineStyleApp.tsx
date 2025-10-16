import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, TextInput, Alert } from 'react-native';

interface Transaction {
  id: string;
  type: 'expense' | 'income';
  amount: number;
  description: string;
  date: Date;
}

export default function InlineStyleApp() {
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
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <View style={{ padding: 20, paddingTop: 50, backgroundColor: '#e74c3c' }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 5 }}>
          💸 Expenses
        </Text>
        <Text style={{ fontSize: 18, color: '#fff', marginBottom: 10 }}>
          Total: ₹{getTotalExpenses().toFixed(2)}
        </Text>
        <TouchableOpacity 
          style={{ backgroundColor: '#fff', padding: 10, borderRadius: 5, alignItems: 'center' }}
          onPress={() => setShowForm(!showForm)}
        >
          <Text style={{ color: '#333', fontWeight: 'bold' }}>
            {showForm ? 'Cancel' : 'Add Expense'}
          </Text>
        </TouchableOpacity>
      </View>

      {showForm && (
        <View style={{ backgroundColor: '#fff', padding: 15, margin: 10, borderRadius: 5 }}>
          <TextInput
            style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10, borderRadius: 5 }}
            placeholder="Amount"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />
          <TextInput
            style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10, borderRadius: 5 }}
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
          />
          <TouchableOpacity 
            style={{ backgroundColor: '#3498db', padding: 10, borderRadius: 5, alignItems: 'center' }}
            onPress={() => addTransaction('expense')}
          >
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>Add Expense</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ 
            backgroundColor: '#fff', 
            padding: 15, 
            margin: 10, 
            borderRadius: 5, 
            flexDirection: 'row', 
            justifyContent: 'space-between', 
            alignItems: 'center' 
          }}>
            <View>
              <Text style={{ fontSize: 16, fontWeight: '500' }}>{item.description}</Text>
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#e74c3c' }}>
                ₹{item.amount.toFixed(2)}
              </Text>
            </View>
            <TouchableOpacity 
              style={{ backgroundColor: '#e74c3c', padding: 8, borderRadius: 5 }}
              onPress={() => deleteTransaction(item.id)}
            >
              <Text style={{ color: '#fff', fontSize: 12 }}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 50, color: '#666' }}>
            No expenses yet
          </Text>
        }
      />
    </View>
  );

  const renderIncome = () => (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <View style={{ padding: 20, paddingTop: 50, backgroundColor: '#27ae60' }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 5 }}>
          💰 Income
        </Text>
        <Text style={{ fontSize: 18, color: '#fff', marginBottom: 10 }}>
          Total: ₹{getTotalIncome().toFixed(2)}
        </Text>
        <TouchableOpacity 
          style={{ backgroundColor: '#fff', padding: 10, borderRadius: 5, alignItems: 'center' }}
          onPress={() => setShowForm(!showForm)}
        >
          <Text style={{ color: '#333', fontWeight: 'bold' }}>
            {showForm ? 'Cancel' : 'Add Income'}
          </Text>
        </TouchableOpacity>
      </View>

      {showForm && (
        <View style={{ backgroundColor: '#fff', padding: 15, margin: 10, borderRadius: 5 }}>
          <TextInput
            style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10, borderRadius: 5 }}
            placeholder="Amount"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />
          <TextInput
            style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10, borderRadius: 5 }}
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
          />
          <TouchableOpacity 
            style={{ backgroundColor: '#3498db', padding: 10, borderRadius: 5, alignItems: 'center' }}
            onPress={() => addTransaction('income')}
          >
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>Add Income</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={income}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ 
            backgroundColor: '#fff', 
            padding: 15, 
            margin: 10, 
            borderRadius: 5, 
            flexDirection: 'row', 
            justifyContent: 'space-between', 
            alignItems: 'center' 
          }}>
            <View>
              <Text style={{ fontSize: 16, fontWeight: '500' }}>{item.description}</Text>
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#27ae60' }}>
                ₹{item.amount.toFixed(2)}
              </Text>
            </View>
            <TouchableOpacity 
              style={{ backgroundColor: '#e74c3c', padding: 8, borderRadius: 5 }}
              onPress={() => deleteTransaction(item.id)}
            >
              <Text style={{ color: '#fff', fontSize: 12 }}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 50, color: '#666' }}>
            No income yet
          </Text>
        }
      />
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      {currentTab === 'expenses' ? renderExpenses() : renderIncome()}
      
      <View style={{ 
        flexDirection: 'row', 
        backgroundColor: '#fff', 
        borderTopWidth: 1, 
        borderTopColor: '#ddd' 
      }}>
        <TouchableOpacity 
          style={[
            { flex: 1, padding: 15, alignItems: 'center' },
            currentTab === 'expenses' && { backgroundColor: '#e74c3c' }
          ]}
          onPress={() => {
            setCurrentTab('expenses');
            setShowForm(false);
            setAmount('');
            setDescription('');
          }}
        >
          <Text style={[
            { color: '#666', fontWeight: 'bold' },
            currentTab === 'expenses' && { color: '#fff' }
          ]}>
            Expenses
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[
            { flex: 1, padding: 15, alignItems: 'center' },
            currentTab === 'income' && { backgroundColor: '#27ae60' }
          ]}
          onPress={() => {
            setCurrentTab('income');
            setShowForm(false);
            setAmount('');
            setDescription('');
          }}
        >
          <Text style={[
            { color: '#666', fontWeight: 'bold' },
            currentTab === 'income' && { color: '#fff' }
          ]}>
            Income
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
