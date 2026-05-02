import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { Trash2, Calendar } from 'lucide-react';

export const TransactionList = () => {
  const { transactions, deleteTransaction } = useContext(GlobalContext);

  return (
    <div className="mt-4">
      <ul className="space-y-4">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400">
            <p className="italic">No transactions yet. Add one to get started!</p>
          </div>
        ) : (
          transactions.map(transaction => (
            <li 
              key={transaction.id} 
              className={`group flex justify-between items-center p-4 bg-white dark:bg-slate-800/50 rounded-2xl border-l-4 shadow-sm transition-all hover:shadow-md ${
                transaction.amount < 0 ? 'border-red-500' : 'border-green-500'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${
                  transaction.amount < 0 ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'
                }`}>
                  <Calendar size={18} />
                </div>
                <div className="flex flex-col">
                  <span className={`font-bold text-lg ${transaction.amount < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {transaction.amount < 0 ? '-' : '+'}₱{Math.abs(transaction.amount).toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-400">Today</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className={`font-bold text-lg ${
                  transaction.amount < 0 ? 'text-red-600' : 'text-green-600'
                }`}>
                  {transaction.amount < 0 ? '-' : '+'}₱{Math.abs(transaction.amount).toLocaleString()}
                </span>
                
                <button 
                  onClick={() => deleteTransaction(transaction.id)}
                  className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  title="Delete Transaction"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};