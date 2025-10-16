import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

// Import screens (we'll create these next)
import ExpenseListScreen from '../screens/ExpenseListScreen';
import IncomeListScreen from '../screens/IncomeListScreen';
import AddExpenseScreen from '../screens/AddExpenseScreen';
import AddIncomeScreen from '../screens/AddIncomeScreen';

export type RootStackParamList = {
  MainTabs: undefined;
  AddExpense: undefined;
  AddIncome: undefined;
};

export type TabParamList = {
  Expenses: undefined;
  Income: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createStackNavigator<RootStackParamList>();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          // Ensure focused is treated as boolean
          const isFocused = Boolean(focused);

          if (route.name === 'Expenses') {
            iconName = isFocused ? 'remove-circle' : 'remove-circle-outline';
          } else {
            iconName = isFocused ? 'add-circle' : 'add-circle-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#e74c3c',
        tabBarInactiveTintColor: 'gray',
        headerStyle: {
          backgroundColor: '#3498db',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Expenses" 
        component={ExpenseListScreen}
        options={{ title: 'Expenses' }}
      />
      <Tab.Screen 
        name="Income" 
        component={IncomeListScreen}
        options={{ title: 'Income' }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="MainTabs" 
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="AddExpense" 
          component={AddExpenseScreen}
          options={{ 
            title: 'Add Expense',
            headerStyle: { backgroundColor: '#e74c3c' },
            headerTintColor: '#fff',
          }}
        />
        <Stack.Screen 
          name="AddIncome" 
          component={AddIncomeScreen}
          options={{ 
            title: 'Add Income',
            headerStyle: { backgroundColor: '#27ae60' },
            headerTintColor: '#fff',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
