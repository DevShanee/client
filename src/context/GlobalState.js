import React, { createContext, useReducer, useEffect } from 'react';
import AppReducer from './AppReducer';

// 1. Initial State includes the salary goal
const initialState = {
  transactions: JSON.parse(localStorage.getItem('transactions')) || [],
  monthlySalary: JSON.parse(localStorage.getItem('monthlySalary')) || 0,
  family_users: JSON.parse(localStorage.getItem('family_users')) || []
};

export const GlobalContext = createContext(initialState);

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  // Persistence for both transactions and salary
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(state.transactions));
    localStorage.setItem('monthlySalary', JSON.stringify(state.monthlySalary));
  }, [state.transactions, state.monthlySalary]);

  // Actions
  function deleteTransaction(id) {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  }

  function addTransaction(transaction) {
    dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
  }

  // New action to set the monthly budget/salary
  function updateSalary(amount) {
    dispatch({ type: 'UPDATE_SALARY', payload: amount });
  }

  return (
    <GlobalContext.Provider value={{
      transactions: state.transactions,
      monthlySalary: state.monthlySalary,
      deleteTransaction,
      addTransaction,
      updateSalary
    }}>
      {children}
    </GlobalContext.Provider>
  );
};