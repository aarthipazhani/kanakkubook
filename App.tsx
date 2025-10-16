import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Alert, ScrollView, Modal, Keyboard } from 'react-native';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);
  const [currentTab, setCurrentTab] = useState('home');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]); // YYYY-MM-DD format
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  // Hide splash screen after 2 seconds
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const addTransaction = () => {
    if (!amount || !description || !selectedDate) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    if (isEditing && editingTransaction) {
      // Update existing transaction
      const updatedTransaction = {
        ...editingTransaction,
        amount: numAmount,
        description: description.trim(),
        date: new Date(selectedDate + 'T00:00:00'),
      };

      if (currentTab === 'expenses') {
        setExpenses(expenses.map(e => e.id === editingTransaction.id ? updatedTransaction : e));
      } else {
        setIncome(income.map(i => i.id === editingTransaction.id ? updatedTransaction : i));
      }

      Alert.alert('Success', `${currentTab === 'expenses' ? 'Expense' : 'Income'} updated!`);
    } else {
      // Add new transaction
      const newTransaction = {
        id: Date.now().toString(),
        amount: numAmount,
        description: description.trim(),
        date: new Date(selectedDate + 'T00:00:00'),
      };

      if (currentTab === 'expenses') {
        setExpenses([...expenses, newTransaction]);
      } else {
        setIncome([...income, newTransaction]);
      }

      Alert.alert('Success', `${currentTab === 'expenses' ? 'Expense' : 'Income'} added!`);
    }

    // Reset form
    setAmount('');
    setDescription('');
    setSelectedDate(new Date().toISOString().split('T')[0]);
    setIsEditing(false);
    setEditingTransaction(null);
    setShowAddForm(false);
  };

  const startEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsEditing(true);
    setAmount(transaction.amount.toString());
    setDescription(transaction.description);
    setSelectedDate(new Date(transaction.date).toISOString().split('T')[0]);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditingTransaction(null);
    setAmount('');
    setDescription('');
    setSelectedDate(new Date().toISOString().split('T')[0]);
    setShowAddForm(false);
  };

  const openAddForm = () => {
    setShowAddForm(true);
    setIsEditing(false);
    setEditingTransaction(null);
    setAmount('');
    setDescription('');
    setSelectedDate(new Date().toISOString().split('T')[0]);
  };

  const deleteTransaction = (id, type) => {
    if (type === 'expenses') {
      setExpenses(expenses.filter(item => item.id !== id));
    } else {
      setIncome(income.filter(item => item.id !== id));
    }
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const totalIncome = income.reduce((sum, inc) => sum + inc.amount, 0);

  const currentData = currentTab === 'expenses' ? expenses : income;
  const currentTotal = currentTab === 'expenses' ? totalExpenses : totalIncome;
  const tabColor = currentTab === 'expenses' ? '#e74c3c' : currentTab === 'income' ? '#27ae60' : '#3498db';
  const tabEmoji = currentTab === 'expenses' ? '💸' : currentTab === 'income' ? '💰' : '🏠';
  const balance = totalIncome - totalExpenses;

  // Dashboard calculations
  const recentTransactions = [...expenses.map(e => ({...e, type: 'expense'})), ...income.map(i => ({...i, type: 'income'}))]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const expenseCount = expenses.length;
  const incomeCount = income.length;
  const avgExpense = expenseCount > 0 ? totalExpenses / expenseCount : 0;
  const avgIncome = incomeCount > 0 ? totalIncome / incomeCount : 0;

  // Month-wise calculations
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const currentMonthExpenses = expenses.filter(e => {
    const expenseDate = new Date(e.date);
    return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
  });

  const currentMonthIncome = income.filter(i => {
    const incomeDate = new Date(i.date);
    return incomeDate.getMonth() === currentMonth && incomeDate.getFullYear() === currentYear;
  });

  const currentMonthExpenseTotal = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const currentMonthIncomeTotal = currentMonthIncome.reduce((sum, i) => sum + i.amount, 0);
  const currentMonthBalance = currentMonthIncomeTotal - currentMonthExpenseTotal;

  // Previous month calculations
  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const prevMonthExpenses = expenses.filter(e => {
    const expenseDate = new Date(e.date);
    return expenseDate.getMonth() === prevMonth && expenseDate.getFullYear() === prevYear;
  });

  const prevMonthIncome = income.filter(i => {
    const incomeDate = new Date(i.date);
    return incomeDate.getMonth() === prevMonth && incomeDate.getFullYear() === prevYear;
  });

  const prevMonthExpenseTotal = prevMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const prevMonthIncomeTotal = prevMonthIncome.reduce((sum, i) => sum + i.amount, 0);

  // Month names
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonthName = monthNames[currentMonth];
  const prevMonthName = monthNames[prevMonth];

  // Splash Screen Component
  const renderSplash = () => (
    <View style={{
      flex: 1,
      backgroundColor: '#3498db',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <View style={{ alignItems: 'center' }}>
        <Text style={{ fontSize: 60, marginBottom: 20 }}>💰</Text>
        <Text style={{
          fontSize: 32,
          fontWeight: 'bold',
          color: '#fff',
          marginBottom: 10,
          textAlign: 'center'
        }}>
          KanakkuBook
        </Text>
        <Text style={{
          fontSize: 16,
          color: '#ecf0f1',
          textAlign: 'center',
          marginBottom: 40
        }}>
          Your Personal Finance Tracker
        </Text>
        <View style={{
          width: 40,
          height: 40,
          borderWidth: 3,
          borderColor: '#fff',
          borderTopColor: 'transparent',
          borderRadius: 20,
          // Simple rotation animation would go here in a real app
        }} />
      </View>
    </View>
  );

  // Show splash screen first
  if (showSplash) {
    return renderSplash();
  }

  // Render Home Dashboard
  const renderHome = () => (
    <ScrollView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <View style={{
        paddingTop: 50,
        paddingBottom: 25,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
          <View style={{
            backgroundColor: '#3498db',
            width: 40,
            height: 40,
            borderRadius: 20,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 12
          }}>
            <Text style={{ fontSize: 20 }}>🏠</Text>
          </View>
          <Text style={{
            fontSize: 24,
            fontWeight: '700',
            color: '#2c3e50',
            fontFamily: 'System'
          }}>
            Dashboard
          </Text>
        </View>

        {/* Balance Cards */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{
            flex: 1,
            backgroundColor: balance >= 0 ? '#e8f5e8' : '#fdeaea',
            borderRadius: 12,
            padding: 15,
            marginRight: 10,
            borderLeftWidth: 4,
            borderLeftColor: balance >= 0 ? '#27ae60' : '#e74c3c'
          }}>
            <Text style={{
              fontSize: 12,
              color: '#7f8c8d',
              fontWeight: '600',
              marginBottom: 5,
              fontFamily: 'System',
              letterSpacing: 0.5
            }}>TOTAL BALANCE</Text>
            <Text style={{
                fontSize: 20,
                fontWeight: '700',
                color: balance >= 0 ? '#27ae60' : '#e74c3c',
                fontFamily: 'System'
              }}>
              ₹{balance.toFixed(2)}
            </Text>
          </View>
          <View style={{
            flex: 1,
            backgroundColor: currentMonthBalance >= 0 ? '#e8f5e8' : '#fdeaea',
            borderRadius: 12,
            padding: 15,
            marginLeft: 10,
            borderLeftWidth: 4,
            borderLeftColor: currentMonthBalance >= 0 ? '#27ae60' : '#e74c3c'
          }}>
            <Text style={{
              fontSize: 12,
              color: '#7f8c8d',
              fontWeight: '600',
              marginBottom: 5,
              fontFamily: 'System',
              letterSpacing: 0.5
            }}>THIS MONTH</Text>
            <Text style={{
              fontSize: 20,
              fontWeight: '700',
              color: currentMonthBalance >= 0 ? '#27ae60' : '#e74c3c',
              fontFamily: 'System'
            }}>
              ₹{currentMonthBalance.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>

      {/* Balance Card */}
      <View style={{ margin: 15, backgroundColor: '#fff', borderRadius: 12, padding: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 15, color: '#2c3e50' }}>
          💰 Current Balance
        </Text>
        <Text style={{
          fontSize: 32,
          fontWeight: 'bold',
          textAlign: 'center',
          color: balance >= 0 ? '#27ae60' : '#e74c3c',
          marginBottom: 10
        }}>
          ₹{balance.toFixed(2)}
        </Text>
        <Text style={{ textAlign: 'center', color: '#7f8c8d', fontSize: 14 }}>
          {balance >= 0 ? '✅ You\'re in the green!' : '⚠️ Spending more than earning'}
        </Text>
      </View>

      {/* Current Month Report */}
      <View style={{ margin: 15, marginTop: 0, backgroundColor: '#fff', borderRadius: 12, padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#2c3e50' }}>
          📅 {currentMonthName} {currentYear} Report
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
          <Text style={{ color: '#7f8c8d' }}>Income:</Text>
          <Text style={{ fontWeight: 'bold', color: '#27ae60' }}>₹{currentMonthIncomeTotal.toFixed(2)}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
          <Text style={{ color: '#7f8c8d' }}>Expenses:</Text>
          <Text style={{ fontWeight: 'bold', color: '#e74c3c' }}>₹{currentMonthExpenseTotal.toFixed(2)}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 10, borderTopWidth: 1, borderTopColor: '#f8f9fa' }}>
          <Text style={{ fontWeight: 'bold' }}>Net Balance:</Text>
          <Text style={{ fontWeight: 'bold', color: currentMonthBalance >= 0 ? '#27ae60' : '#e74c3c' }}>
            ₹{currentMonthBalance.toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Previous Month Comparison */}
      <View style={{ margin: 15, marginTop: 0, backgroundColor: '#fff', borderRadius: 12, padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#2c3e50' }}>
          📊 Month Comparison
        </Text>
        <View style={{ flexDirection: 'row', marginBottom: 15 }}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#2c3e50', marginBottom: 5 }}>{prevMonthName}</Text>
            <Text style={{ fontSize: 12, color: '#27ae60', marginBottom: 2 }}>Income: ₹{prevMonthIncomeTotal.toFixed(2)}</Text>
            <Text style={{ fontSize: 12, color: '#e74c3c' }}>Expenses: ₹{prevMonthExpenseTotal.toFixed(2)}</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#2c3e50', marginBottom: 5 }}>{currentMonthName}</Text>
            <Text style={{ fontSize: 12, color: '#27ae60', marginBottom: 2 }}>Income: ₹{currentMonthIncomeTotal.toFixed(2)}</Text>
            <Text style={{ fontSize: 12, color: '#e74c3c' }}>Expenses: ₹{currentMonthExpenseTotal.toFixed(2)}</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ color: '#7f8c8d' }}>Income Change:</Text>
          <Text style={{
            fontWeight: 'bold',
            color: currentMonthIncomeTotal >= prevMonthIncomeTotal ? '#27ae60' : '#e74c3c'
          }}>
            {prevMonthIncomeTotal > 0 ?
              (((currentMonthIncomeTotal - prevMonthIncomeTotal) / prevMonthIncomeTotal) * 100).toFixed(1) + '%' :
              'N/A'
            }
          </Text>
        </View>
      </View>

      {/* Summary Cards */}
      <View style={{ flexDirection: 'row', margin: 15, marginTop: 0 }}>
        <View style={{ flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 15, marginRight: 7.5 }}>
          <Text style={{ fontSize: 14, color: '#e74c3c', fontWeight: 'bold', marginBottom: 5 }}>💸 ALL TIME</Text>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#e74c3c' }}>₹{totalExpenses.toFixed(2)}</Text>
          <Text style={{ fontSize: 12, color: '#7f8c8d', marginTop: 5 }}>{expenseCount} transactions</Text>
          <Text style={{ fontSize: 12, color: '#7f8c8d' }}>Avg: ₹{avgExpense.toFixed(2)}</Text>
        </View>
        <View style={{ flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 15, marginLeft: 7.5 }}>
          <Text style={{ fontSize: 14, color: '#27ae60', fontWeight: 'bold', marginBottom: 5 }}>💰 ALL TIME</Text>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#27ae60' }}>₹{totalIncome.toFixed(2)}</Text>
          <Text style={{ fontSize: 12, color: '#7f8c8d', marginTop: 5 }}>{incomeCount} transactions</Text>
          <Text style={{ fontSize: 12, color: '#7f8c8d' }}>Avg: ₹{avgIncome.toFixed(2)}</Text>
        </View>
      </View>



      {/* Recent Transactions */}
      <View style={{ margin: 15, marginTop: 0, backgroundColor: '#fff', borderRadius: 12, padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#2c3e50' }}>
          🕒 Recent Transactions
        </Text>
        {recentTransactions.length > 0 ? (
          recentTransactions.map((transaction) => (
            <View key={transaction.id} style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 8,
              borderBottomWidth: 1,
              borderBottomColor: '#f8f9fa'
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '500' }}>{transaction.description}</Text>
                <Text style={{ fontSize: 12, color: '#7f8c8d' }}>
                  {transaction.type === 'expense' ? '💸 Expense' : '💰 Income'} • {new Date(transaction.date).toLocaleDateString()}
                </Text>
              </View>
              <Text style={{
                fontSize: 14,
                fontWeight: 'bold',
                color: transaction.type === 'expense' ? '#e74c3c' : '#27ae60'
              }}>
                {transaction.type === 'expense' ? '-' : '+'}₹{transaction.amount.toFixed(2)}
              </Text>
            </View>
          ))
        ) : (
          <Text style={{ textAlign: 'center', color: '#7f8c8d', fontStyle: 'italic' }}>
            No transactions yet. Start by adding some income or expenses!
          </Text>
        )}
      </View>

      {/* Bottom spacing */}
      <View style={{ height: 100 }} />
    </ScrollView>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      {currentTab === 'home' ? renderHome() : (
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View style={{
            paddingTop: 50,
            paddingBottom: 20,
            paddingHorizontal: 20,
            backgroundColor: '#fff',
            borderBottomWidth: 1,
            borderBottomColor: '#f0f0f0',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
              <View style={{
                backgroundColor: tabColor,
                width: 40,
                height: 40,
                borderRadius: 20,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12
              }}>
                <Text style={{ fontSize: 20 }}>{tabEmoji}</Text>
              </View>
              <Text style={{
                fontSize: 24,
                fontWeight: '700',
                color: '#2c3e50',
                fontFamily: 'System'
              }}>
                {currentTab === 'expenses' ? 'Expenses' : 'Income'}
              </Text>
            </View>
            <Text style={{
              fontSize: 14,
              color: '#7f8c8d',
              textAlign: 'center',
              marginTop: 8,
              fontFamily: 'System',
              fontWeight: '500'
            }}>
              {currentData.length} {currentData.length === 1 ? 'transaction' : 'transactions'}
            </Text>
          </View>

          {/* Transaction List */}
          <ScrollView style={{ flex: 1, paddingHorizontal: 15, paddingTop: 15 }}>
            {currentData.map((item) => (
              <View key={item.id} style={{
                backgroundColor: '#fff',
                padding: 15,
                marginBottom: 10,
                borderRadius: 8,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
                elevation: 2
              }}>
                <View style={{ flex: 1 }}>
                  <Text style={{
                    fontSize: 16,
                    fontWeight: '600',
                    fontFamily: 'System',
                    color: '#2c3e50'
                  }}>{item.description}</Text>
                  <Text style={{
                    fontSize: 14,
                    color: '#7f8c8d',
                    marginTop: 2,
                    fontFamily: 'System',
                    fontWeight: '400'
                  }}>
                    {new Date(item.date).toLocaleDateString()}
                  </Text>
                  <Text style={{
                    fontSize: 16,
                    fontWeight: '700',
                    color: tabColor,
                    fontFamily: 'System',
                    marginTop: 4
                  }}>
                    ₹{item.amount.toFixed(2)}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row' }}>
                  <TouchableOpacity
                    style={{ backgroundColor: '#3498db', padding: 8, borderRadius: 5, minWidth: 50, alignItems: 'center', marginRight: 8 }}
                    onPress={() => {
                      startEdit(item);
                      setShowAddForm(true);
                    }}
                  >
                    <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{ backgroundColor: '#e74c3c', padding: 8, borderRadius: 5, minWidth: 50, alignItems: 'center' }}
                    onPress={() => deleteTransaction(item.id, currentTab)}
                  >
                    <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            {currentData.length === 0 && (
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 }}>
                <Text style={{ fontSize: 60, marginBottom: 20 }}>{tabEmoji}</Text>
                <Text style={{ fontSize: 18, color: '#666', textAlign: 'center', marginBottom: 10 }}>
                  No {currentTab} yet
                </Text>
                <Text style={{ fontSize: 14, color: '#999', textAlign: 'center' }}>
                  Tap the + button to add your first {currentTab.slice(0, -1)}
                </Text>
              </View>
            )}
            {/* Bottom spacing for floating button */}
            <View style={{ height: 100 }} />
          </ScrollView>

          {/* Floating Add Button */}
          <TouchableOpacity
            style={{
              position: 'absolute',
              bottom: 30,
              right: 20,
              backgroundColor: tabColor,
              width: 60,
              height: 60,
              borderRadius: 30,
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 6,
              elevation: 8
            }}
            onPress={openAddForm}
          >
            <Text style={{ color: '#fff', fontSize: 24, fontWeight: 'bold' }}>+</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Tab Bar */}
      <View style={{
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#ddd',
        paddingBottom: 10, // Add bottom padding for better touch area
        paddingTop: 5
      }}>
        <TouchableOpacity
          style={[
            {
              flex: 1,
              paddingVertical: 20, // Increased vertical padding for better touch
              paddingHorizontal: 10,
              alignItems: 'center',
              minHeight: 60 // Minimum touch target height
            },
            currentTab === 'home' && { backgroundColor: '#3498db', borderRadius: 8, margin: 5 }
          ]}
          onPress={() => {
            setCurrentTab('home');
            cancelEdit(); // Reset edit state when switching tabs
          }}
        >
          <Text style={{ fontSize: 20, marginBottom: 2 }}>🏠</Text>
          <Text style={[
            {
              fontWeight: '600',
              fontSize: 12,
              fontFamily: 'System',
              letterSpacing: 0.3
            },
            currentTab === 'home' ? { color: '#fff' } : { color: '#666' }
          ]}>
            Home
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            {
              flex: 1,
              paddingVertical: 20, // Increased vertical padding for better touch
              paddingHorizontal: 10,
              alignItems: 'center',
              minHeight: 60 // Minimum touch target height
            },
            currentTab === 'expenses' && { backgroundColor: '#e74c3c', borderRadius: 8, margin: 5 }
          ]}
          onPress={() => {
            setCurrentTab('expenses');
            cancelEdit(); // Reset edit state when switching tabs
          }}
        >
          <Text style={{ fontSize: 20, marginBottom: 2 }}>💸</Text>
          <Text style={[
            {
              fontWeight: '600',
              fontSize: 12,
              fontFamily: 'System',
              letterSpacing: 0.3
            },
            currentTab === 'expenses' ? { color: '#fff' } : { color: '#666' }
          ]}>
            Expenses
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            {
              flex: 1,
              paddingVertical: 20, // Increased vertical padding for better touch
              paddingHorizontal: 10,
              alignItems: 'center',
              minHeight: 60 // Minimum touch target height
            },
            currentTab === 'income' && { backgroundColor: '#27ae60', borderRadius: 8, margin: 5 }
          ]}
          onPress={() => {
            setCurrentTab('income');
            cancelEdit(); // Reset edit state when switching tabs
          }}
        >
          <Text style={{ fontSize: 20, marginBottom: 2 }}>💰</Text>
          <Text style={[
            {
              fontWeight: '600',
              fontSize: 12,
              fontFamily: 'System',
              letterSpacing: 0.3
            },
            currentTab === 'income' ? { color: '#fff' } : { color: '#666' }
          ]}>
            Income
          </Text>
        </TouchableOpacity>
      </View>

      {/* Date Picker Modal */}
      <Modal
        visible={showDatePicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDatePicker(false)}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.5)',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <View style={{
            backgroundColor: '#fff',
            borderRadius: 12,
            padding: 20,
            margin: 20,
            width: '80%',
            maxWidth: 300
          }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' }}>
              Select Date
            </Text>

            {/* Simple date input */}
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                padding: 12,
                borderRadius: 8,
                marginBottom: 20,
                fontSize: 16,
                textAlign: 'center'
              }}
              placeholder="YYYY-MM-DD"
              value={selectedDate}
              onChangeText={(text) => {
                // Basic date format validation
                if (text.length <= 10) {
                  setSelectedDate(text);
                }
              }}
              maxLength={10}
            />

            {/* Quick date buttons */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: 14, color: '#666', marginBottom: 10 }}>Quick Select:</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <TouchableOpacity
                  style={{
                    backgroundColor: '#f8f9fa',
                    padding: 8,
                    borderRadius: 6,
                    flex: 1,
                    marginRight: 5,
                    alignItems: 'center'
                  }}
                  onPress={() => {
                    const today = new Date();
                    setSelectedDate(today.toISOString().split('T')[0]);
                  }}
                >
                  <Text style={{ fontSize: 12, color: '#333' }}>Today</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    backgroundColor: '#f8f9fa',
                    padding: 8,
                    borderRadius: 6,
                    flex: 1,
                    marginHorizontal: 5,
                    alignItems: 'center'
                  }}
                  onPress={() => {
                    const yesterday = new Date();
                    yesterday.setDate(yesterday.getDate() - 1);
                    setSelectedDate(yesterday.toISOString().split('T')[0]);
                  }}
                >
                  <Text style={{ fontSize: 12, color: '#333' }}>Yesterday</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    backgroundColor: '#f8f9fa',
                    padding: 8,
                    borderRadius: 6,
                    flex: 1,
                    marginLeft: 5,
                    alignItems: 'center'
                  }}
                  onPress={() => {
                    const lastWeek = new Date();
                    lastWeek.setDate(lastWeek.getDate() - 7);
                    setSelectedDate(lastWeek.toISOString().split('T')[0]);
                  }}
                >
                  <Text style={{ fontSize: 12, color: '#333' }}>Last Week</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Action buttons */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <TouchableOpacity
                style={{
                  backgroundColor: '#e74c3c',
                  padding: 12,
                  borderRadius: 8,
                  flex: 1,
                  marginRight: 10,
                  alignItems: 'center'
                }}
                onPress={() => setShowDatePicker(false)}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  backgroundColor: '#27ae60',
                  padding: 12,
                  borderRadius: 8,
                  flex: 1,
                  marginLeft: 10,
                  alignItems: 'center'
                }}
                onPress={() => setShowDatePicker(false)}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Add/Edit Form Modal */}
      <Modal
        visible={showAddForm}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowAddForm(false)}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20
          }}
          activeOpacity={1}
          onPress={() => {
            Keyboard.dismiss();
            setShowAddForm(false);
            cancelEdit();
          }}
        >
          <TouchableOpacity
            style={{
              backgroundColor: '#fff',
              borderRadius: 16,
              padding: 24,
              width: '100%',
              maxWidth: 400,
              maxHeight: '80%'
            }}
            activeOpacity={1}
            onPress={() => {}} // Prevent modal close when tapping inside
          >
            {/* Form Header */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{
                  backgroundColor: tabColor,
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12
                }}>
                  <Text style={{ fontSize: 16 }}>{tabEmoji}</Text>
                </View>
                <View>
                  <Text style={{
                    fontSize: 20,
                    fontWeight: '700',
                    color: '#2c3e50',
                    fontFamily: 'System'
                  }}>
                    {isEditing ? 'Edit' : 'Add'} {currentTab === 'expenses' ? 'Expense' : 'Income'}
                  </Text>
                  <Text style={{
                    fontSize: 12,
                    color: '#7f8c8d',
                    marginTop: 2,
                    fontFamily: 'System',
                    fontWeight: '400'
                  }}>
                    {isEditing ? 'Update transaction details' : 'Enter transaction details'}
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={{
                  backgroundColor: '#f8f9fa',
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: '#e9ecef'
                }}
                onPress={() => {
                  Keyboard.dismiss();
                  setShowAddForm(false);
                  cancelEdit();
                }}
              >
                <Text style={{ color: '#6c757d', fontSize: 16, fontWeight: 'bold' }}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Date Field */}
              <View style={{ marginBottom: 15 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#2c3e50',
                  marginBottom: 8,
                  fontFamily: 'System',
                  letterSpacing: 0.3
                }}>
                  Date *
                </Text>
                <TouchableOpacity
                  style={{
                    borderWidth: 1,
                    borderColor: '#ddd',
                    padding: 15,
                    borderRadius: 8,
                    backgroundColor: '#f8f9fa',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                  onPress={() => setShowDatePicker(true)}
                >
                  <Text style={{ color: '#333', fontSize: 16 }}>
                    {selectedDate && selectedDate !== '' ?
                      new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      }) :
                      'Select Date'
                    }
                  </Text>
                  <Text style={{ color: '#666', fontSize: 18 }}>📅</Text>
                </TouchableOpacity>
              </View>

              {/* Amount Field */}
              <View style={{ marginBottom: 15 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#2c3e50',
                  marginBottom: 8,
                  fontFamily: 'System',
                  letterSpacing: 0.3
                }}>
                  Amount *
                </Text>
                <TextInput
                  style={{
                    borderWidth: 1,
                    borderColor: '#ddd',
                    padding: 15,
                    borderRadius: 8,
                    fontSize: 16,
                    backgroundColor: '#fff'
                  }}
                  placeholder="Enter amount (₹)"
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                  returnKeyType="next"
                  onSubmitEditing={() => Keyboard.dismiss()}
                />
              </View>

              {/* Description Field */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#2c3e50',
                  marginBottom: 8,
                  fontFamily: 'System',
                  letterSpacing: 0.3
                }}>
                  Description *
                </Text>
                <TextInput
                  style={{
                    borderWidth: 1,
                    borderColor: '#ddd',
                    padding: 15,
                    borderRadius: 8,
                    fontSize: 16,
                    backgroundColor: '#fff'
                  }}
                  placeholder="Enter description"
                  value={description}
                  onChangeText={setDescription}
                  returnKeyType="done"
                  onSubmitEditing={() => Keyboard.dismiss()}
                />
              </View>

              {/* Submit Button */}
              <TouchableOpacity
                style={{
                  backgroundColor: tabColor,
                  padding: 15,
                  borderRadius: 8,
                  alignItems: 'center',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                  marginBottom: 20
                }}
                onPress={addTransaction}
              >
                <Text style={{
                  color: '#fff',
                  fontWeight: '700',
                  fontSize: 16,
                  fontFamily: 'System',
                  letterSpacing: 0.5
                }}>
                  {isEditing ? 'Update' : 'Add'} {currentTab === 'expenses' ? 'Expense' : 'Income'}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
