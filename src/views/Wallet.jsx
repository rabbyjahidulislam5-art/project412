import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, Download, ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react';

export default function Wallet({
  user,
  walletBalance,
  activities,
  onOpenTopUp,
  onOpenScanPay,
  onDownloadStatement
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All'); // 'All' | 'Credits' | 'Debits'
  const [qrTimer, setQrTimer] = useState(300); // 5 minutes countdown

  // QR refresh timer
  useEffect(() => {
    const interval = setInterval(() => {
      setQrTimer((prev) => (prev > 0 ? prev - 1 : 300));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatQrTimer = () => {
    const mins = Math.floor(qrTimer / 60);
    const secs = qrTimer % 60;
    return `Auto-refreshes in ${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const forceRefreshQr = () => {
    setQrTimer(300);
  };

  // Filter transactions based on search and type dropdowns
  const filteredActivities = activities.filter((act) => {
    const matchesSearch = act.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          act.type.toLowerCase().includes(searchTerm.toLowerCase());
    
    const isCredit = act.amount > 0;
    const matchesType = filterType === 'All' || 
                        (filterType === 'Credits' && isCredit) || 
                        (filterType === 'Debits' && !isCredit);
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in-up">
      
      {/* Top Banner Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Virtual Debit Card & Actions */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Virtual Card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white p-6 md:p-8 shadow-lg border border-brand-800 select-none">
            <div className="absolute top-[-50%] right-[-10%] w-80 h-80 rounded-full bg-blue-500/20 blur-[90px] pointer-events-none"></div>
            <div className="absolute bottom-[-50%] left-[-10%] w-80 h-80 rounded-full bg-teal-500/10 blur-[90px] pointer-events-none"></div>
            
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold text-teal-300 uppercase tracking-widest">EWU Campus Pay</p>
                <h4 className="text-xl font-bold tracking-wide mt-1.5 font-display">Virtual Student Account</h4>
              </div>
              <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                <span className="font-extrabold text-xs text-white">VISA</span>
              </div>
            </div>

            <div className="mt-10 mb-4">
              <p className="text-[10px] font-bold text-brand-200 uppercase tracking-wider">Available Balance</p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-1 font-display">
                ৳{walletBalance.toLocaleString()}
              </h2>
            </div>

            <div className="flex justify-between items-end border-t border-white/10 pt-4 text-xs">
              <div>
                <p className="text-[9px] text-brand-300 uppercase">Account Holder</p>
                <p className="font-bold text-white mt-0.5">{user?.name || 'Jahidul Islam'}</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-brand-300 uppercase">Student ID</p>
                <p className="font-bold text-white mt-0.5">{user?.id || '2023-2-60-053'}</p>
              </div>
            </div>
          </div>

          {/* Quick Buttons */}
          <div className="flex gap-4">
            <button
              onClick={onOpenTopUp}
              className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>Top-Up Wallet</span>
            </button>
            <button
              onClick={onOpenScanPay}
              className="flex-1 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold py-3 px-4 rounded-xl text-xs shadow-sm transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>Scan & Pay</span>
            </button>
          </div>
        </div>

        {/* My QR Code Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col items-center justify-between text-center select-none">
          <div className="space-y-1.5">
            <h4 className="font-bold font-display text-brand-900 text-sm">My QR Code</h4>
            <p className="text-xs text-slate-400">Scan to receive funds or pay instantly on campus.</p>
          </div>

          {/* QR Code Container */}
          <div className="my-6 p-4 border border-slate-100 bg-slate-50 rounded-2xl shadow-inner relative group">
            {/* Draw Simulated QR Code with SVGs */}
            <svg className="w-36 h-36 mx-auto text-brand-900" viewBox="0 0 100 100" fill="currentColor">
              {/* Top-Left Corner Box */}
              <rect x="0" y="0" width="25" height="25" />
              <rect x="5" y="5" width="15" height="15" fill="white" />
              <rect x="9" y="9" width="7" height="7" />
              {/* Top-Right Corner Box */}
              <rect x="75" y="0" width="25" height="25" />
              <rect x="80" y="5" width="15" height="15" fill="white" />
              <rect x="84" y="9" width="7" height="7" />
              {/* Bottom-Left Corner Box */}
              <rect x="0" y="75" width="25" height="25" />
              <rect x="5" y="80" width="15" height="15" fill="white" />
              <rect x="9" y="84" width="7" height="7" />
              {/* Random QR pixels */}
              <rect x="35" y="5" width="5" height="5" />
              <rect x="45" y="10" width="10" height="5" />
              <rect x="60" y="5" width="5" height="15" />
              <rect x="35" y="25" width="15" height="5" />
              <rect x="55" y="25" width="5" height="10" />
              <rect x="65" y="20" width="5" height="5" />
              {/* Center Box */}
              <rect x="40" y="40" width="20" height="20" fill="white" />
              <rect x="45" y="45" width="10" height="10" fill="#0ea5e9" />
              {/* Bottom-Right Random pixels */}
              <rect x="80" y="35" width="15" height="5" />
              <rect x="75" y="45" width="5" height="15" />
              <rect x="90" y="55" width="10" height="10" />
              <rect x="35" y="65" width="10" height="5" />
              <rect x="50" y="60" width="15" height="15" />
              <rect x="70" y="75" width="5" height="5" />
              <rect x="80" y="85" width="15" height="10" />
            </svg>
          </div>

          <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-bold">
            <button onClick={forceRefreshQr} className="hover:text-brand-600 transition-colors p-1 flex items-center space-x-1 cursor-pointer">
              <RefreshCw className="h-3 w-3 animate-spin" style={{ animationDuration: '3s' }} />
              <span>{formatQrTimer()}</span>
            </button>
          </div>
        </div>

      </div>

      {/* Transaction History Ledger */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-6">
        
        {/* Ledger Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h4 className="font-bold font-display text-brand-900 text-sm md:text-base">Transaction History</h4>
            <p className="text-xs text-slate-400">Review your recent campus spending and top-ups.</p>
          </div>
          
          <button 
            onClick={onDownloadStatement}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2 px-4 rounded-xl text-xs transition-all cursor-pointer shadow-sm"
          >
            <Download className="h-4 w-4" />
            <span>Export Statement</span>
          </button>
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-col sm:flex-row gap-3">
          
          {/* Search bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="w-full pl-9.5 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white text-slate-800 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Type Dropdown */}
          <div className="relative">
            <select
              className="px-3.5 py-2 pr-8 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 text-slate-700 font-semibold appearance-none cursor-pointer"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Credits">Credits (Top-ups)</option>
              <option value="Debits">Debits (Payments)</option>
            </select>
            <ChevronDown className="absolute right-3.5 top-2.5 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
          </div>

        </div>

        {/* Ledger Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-3">Date/Time</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Description</th>
                <th className="py-2.5 px-3 text-right">Amount</th>
                <th className="py-2.5 px-3 text-right">Balance After</th>
              </tr>
            </thead>
            <tbody>
              {filteredActivities.map((act) => {
                const isCredit = act.amount > 0;
                return (
                  <tr key={act.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors font-medium text-slate-600">
                    <td className="py-3 px-3 truncate max-w-[130px]">{act.time}</td>
                    <td className="py-3 px-3">
                      <span className={`inline-flex items-center space-x-1 text-[9px] font-extrabold uppercase rounded-full px-2 py-0.5 border
                        ${isCredit 
                          ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                          : 'bg-slate-50 text-slate-500 border-slate-250'}`}>
                        {isCredit ? <ArrowDownLeft className="h-2.5 w-2.5" /> : <ArrowUpRight className="h-2.5 w-2.5" />}
                        <span>{isCredit ? 'Credit' : 'Debit'}</span>
                      </span>
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-800">{act.description}</td>
                    <td className={`py-3 px-3 text-right font-bold ${isCredit ? 'text-emerald-600' : 'text-slate-800'}`}>
                      {isCredit ? '+' : '-'}৳{Math.abs(act.amount).toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-right font-semibold text-slate-700">৳{act.balanceAfter.toLocaleString()}</td>
                  </tr>
                );
              })}
              {filteredActivities.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400 font-semibold">
                    No transactions matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
