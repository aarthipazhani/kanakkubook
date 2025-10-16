import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput, Alert, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const { width, height } = Dimensions.get('window');

const Tab = createBottomTabNavigator();

// Basic Expenses Screen with Add functionality
const ExpensesScreen = () => {
  const { transactions, getTotalExpenses, addTransaction, deleteTransaction } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const expenses = transactions.filter(t => t.type === 'expense');

  const handleAddExpense = () => {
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
    setShowAddForm(false);
    Alert.alert('Success', 'Expense added successfully!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>💸 Expenses</Text>
        <Text style={styles.total}>Total: ₹{getTotalExpenses().toFixed(2)}</Text>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: '#e74c3c' }]}
          onPress={() => setShowAddForm(!showAddForm)}
        >
          <Ionicons
            name={showAddForm ? "close" : "add"}
            size={16}
            color="#fff"
            style={{ marginRight: 5 }}
          />
          <Text style={styles.addButtonText}>
            {showAddForm ? 'Cancel' : 'Add Expense'}
          </Text>
        </TouchableOpacity>
      </View>

      {showAddForm && (
        <View style={styles.addForm}>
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
          <TouchableOpacity style={styles.submitButton} onPress={handleAddExpense}>
            <Text style={styles.submitButtonText}>Add Expense</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.itemContent}>
              <Text style={styles.description}>{item.description}</Text>
              <Text style={styles.amount}>₹{item.amount.toFixed(2)}</Text>
            </View>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteTransaction(item.id)}
            >
              <Ionicons name="trash" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No expenses yet</Text>
        }
      />
    </SafeAreaView>
  );
};

// Basic Income Screen with Add functionality
const IncomeScreen = () => {
  const { transactions, getTotalIncome, addTransaction, deleteTransaction } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const income = transactions.filter(t => t.type === 'income');

  const handleAddIncome = () => {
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
    setShowAddForm(false);
    Alert.alert('Success', 'Income added successfully!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, { backgroundColor: '#27ae60' }]}>
        <Text style={styles.title}>💰 Income</Text>
        <Text style={styles.total}>Total: ₹{getTotalIncome().toFixed(2)}</Text>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: '#2ecc71' }]}
          onPress={() => setShowAddForm(!showAddForm)}
        >
          <Ionicons
            name={showAddForm ? "close" : "add"}
            size={16}
            color="#fff"
            style={{ marginRight: 5 }}
          />
          <Text style={styles.addButtonText}>
            {showAddForm ? 'Cancel' : 'Add Income'}
          </Text>
        </TouchableOpacity>
      </View>

      {showAddForm && (
        <View style={styles.addForm}>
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
          <TouchableOpacity style={styles.submitButton} onPress={handleAddIncome}>
            <Text style={styles.submitButtonText}>Add Income</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={income}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.itemContent}>
              <Text style={styles.description}>{item.description}</Text>
              <Text style={styles.amount}>₹{item.amount.toFixed(2)}</Text>
            </View>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteTransaction(item.id)}
            >
              <Ionicons name="trash" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No income yet</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: width * 0.05, // 5% of screen width
    paddingTop: width * 0.08, // 8% of screen width for top padding
    backgroundColor: '#3498db',
    minHeight: height * 0.2, // 20% of screen height
  },
  title: {
    fontSize: Math.min(width * 0.06, 24), // Responsive font size
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  total: {
    fontSize: Math.min(width * 0.045, 18), // Responsive font size
    color: '#fff',
    marginBottom: 15,
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#2ecc71',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: 44, // Minimum touch target
  },
  addButtonText: {
    color: '#fff',
    fontSize: Math.min(width * 0.04, 16), // Responsive font size
    fontWeight: 'bold',
  },
  addForm: {
    backgroundColor: '#fff',
    padding: width * 0.05, // 5% of screen width
    margin: width * 0.025, // 2.5% of screen width
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e1e8ed',
    borderRadius: 8,
    padding: 15,
    marginBottom: 12,
    fontSize: Math.min(width * 0.04, 16), // Responsive font size
    backgroundColor: '#f8f9fa',
    minHeight: 44, // Minimum touch target
  },
  submitButton: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    minHeight: 44, // Minimum touch target
  },
  submitButtonText: {
    color: '#fff',
    fontSize: Math.min(width * 0.04, 16), // Responsive font size
    fontWeight: 'bold',
  },
  item: {
    backgroundColor: '#fff',
    padding: width * 0.04, // 4% of screen width
    marginHorizontal: width * 0.025, // 2.5% of screen width
    marginVertical: 6,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    minHeight: 60, // Minimum height for better touch targets
  },
  itemContent: {
    flex: 1,
    paddingRight: 10,
  },
  description: {
    fontSize: Math.min(width * 0.04, 16), // Responsive font size
    color: '#2c3e50',
    marginBottom: 4,
    fontWeight: '500',
  },
  amount: {
    fontSize: Math.min(width * 0.045, 18), // Responsive font size
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    padding: 12,
    borderRadius: 8,
    marginLeft: 10,
    minWidth: 44, // Minimum touch target
    minHeight: 44, // Minimum touch target
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    textAlign: 'center',
    marginTop: height * 0.1, // 10% of screen height
    fontSize: Math.min(width * 0.04, 16), // Responsive font size
    color: '#7f8c8d',
    paddingHorizontal: width * 0.1, // 10% of screen width
  },
});

export default function BasicNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'Expenses') {
              iconName = focused ? 'remove-circle' : 'remove-circle-outline';
            } else {
              iconName = focused ? 'add-circle' : 'add-circle-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#e74c3c',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
          tabBarStyle: {
            paddingBottom: 5,
            height: 60,
          },
        })}
      >
        <Tab.Screen
          name="Expenses"
          component={ExpensesScreen}
          options={{
            tabBarLabel: 'Expenses',
          }}
        />
        <Tab.Screen
          name="Income"
          component={IncomeScreen}
          options={{
            tabBarLabel: 'Income',
            tabBarActiveTintColor: '#27ae60',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
