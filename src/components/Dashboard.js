import React, { useContext, useState } from 'react';
import { GlobalContext } from '../context/GlobalState';
import {TransactionList} from './TransactionList';
import {AddTransaction} from './AddTransaction';
import { Wallet, ArrowUpCircle, ArrowDownCircle, Banknote } from 'lucide-react';

const Dashboard = () => {
  const { transactions, monthlySalary, updateSalary } = useContext(GlobalContext);
  const [isEditingSalary, setIsEditingSalary] = useState(false);
  const [tempSalary, setTempSalary] = useState(monthlySalary);

  // 1. Calculate ONLY Expenses (negative amounts)
  const totalExpenses = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  // 2. Calculate the "Tira" (Remaining Salary)
  // totalExpenses is already negative, so we use + to subtract it
  const remainingSalary = monthlySalary + totalExpenses;

  const handleSalarySubmit = (e) => {
    e.preventDefault();
    updateSalary(Number(tempSalary));
    setIsEditingSalary(false);
  };

  return (
    <div className="space-y-8">
      {/* 3. Top Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Monthly Salary Card (Input) */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm relative group">
          <div className="flex justify-between items-start mb-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Target Salary</p>
            <Banknote className="text-blue-500" size={20} />
          </div>
          
          {isEditingSalary ? (
            <form onSubmit={handleSalarySubmit} className="flex gap-2">
              <input 
                type="number" 
                autoFocus
                className="w-full bg-slate-50 dark:bg-slate-900 border border-pink-200 rounded-lg p-1 text-xl font-bold dark:text-white"
                value={tempSalary}
                onChange={(e) => setTempSalary(e.target.value)}
                onBlur={handleSalarySubmit}
              />
            </form>
          ) : (
            <h2 
              onClick={() => setIsEditingSalary(true)}
              className="text-2xl font-bold text-slate-800 dark:text-white cursor-pointer hover:text-pink-500 transition-colors"
            >
              ₱{monthlySalary.toLocaleString()}
            </h2>
          )}
          <p className="text-[10px] text-slate-400 mt-1 italic">Click amount to edit</p>
        </div>

        {/* Total Expenses Card (Auto-Deducting) */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Expenses</p>
            <ArrowDownCircle className="text-red-500" size={20} />
          </div>
          <h2 className="text-2xl font-bold text-red-500">
            -₱{Math.abs(totalExpenses).toLocaleString()}
          </h2>
        </div>

        {/* THE "TIRA" CARD */}
        <div className="bg-pink-500 p-6 rounded-3xl shadow-lg shadow-pink-500/20 text-white">
          <div className="flex justify-between items-start mb-2">
            <p className="text-xs font-bold text-pink-100 uppercase tracking-wider text-opacity-80">Remaining (Tira)</p>
            <Wallet className="text-white text-opacity-80" size={20} />
          </div>
          <h2 className="text-3xl font-black">
            ₱{remainingSalary.toLocaleString()}
          </h2>
          {/* Progress Bar Visual */}
          <div className="mt-4 w-full bg-pink-400/40 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-white h-full transition-all duration-700" 
              style={{ width: `${Math.max(0, (remainingSalary / monthlySalary) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <TransactionList />
        </div>
        <div>
          <AddTransaction />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;