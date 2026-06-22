import React, { useState, useEffect } from 'react';
import { AlertCircle, Wallet, FileText, Lock, Unlock, HelpCircle, ArrowUpRight, ArrowDownLeft, ChevronRight, Zap } from 'lucide-react';

// Count-up helper component for wallet balance
function AnimatedNumber({ value }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = displayValue;
    const end = parseInt(value, 10);
    if (start === end) return;

    // Fast count-up duration (300ms)
    const duration = 400; 
    const range = end - start;
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / duration, 1);
      
      // Ease out quad formula
      const ease = progressRatio * (2 - progressRatio);
      const current = Math.round(start + range * ease);
      setDisplayValue(current);

      if (progress < duration) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return <span>৳{displayValue.toLocaleString()}</span>;
}

export default function Dashboard({
  user,
  walletBalance,
  outstandingDues,
  activeFinesCount,
  isAdvisingLocked,
  installments,
  activities,
  setCurrentView,
  onOpenTopUp,
  onOpenScanPay,
  onOpenPayInstallment
}) {
  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in-up">
      
      {/* Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-brand-900 text-white p-6 md:p-8 shadow-premium select-none">
        <div className="absolute top-[-50%] right-[-10%] w-96 h-96 rounded-full bg-brand-600/30 blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-[-50%] left-[-10%] w-96 h-96 rounded-full bg-teal-500/10 blur-[100px] pointer-events-none"></div>
        
        <div className="z-10 relative">
          <div className="inline-block p-1 px-3 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[10px] font-bold uppercase tracking-wider mb-3">
            Academic Year 2026
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight font-display">
            Welcome back, {user?.name || 'Jahidul'}! 👋
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs md:text-sm text-brand-200">
            <span className="font-semibold px-2 py-0.5 bg-brand-800/60 rounded border border-brand-700">ID: {user?.id}</span>
            <span className="hidden md:inline">•</span>
            <span className="font-semibold">{user?.department}</span>
            <span className="hidden md:inline">•</span>
            <span className="font-semibold text-teal-400">Summer 2026 Semester</span>
          </div>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Outstanding Dues */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Outstanding Dues</p>
              <h3 className="text-2xl font-bold font-display text-brand-900 mt-1.5">
                ৳{outstandingDues.toLocaleString()}
              </h3>
            </div>
            <span className="px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md bg-red-50 text-red-600 border border-red-100">
              Overdue
            </span>
          </div>
          <div className="mt-4 pt-3.5 border-t border-slate-100 flex justify-between items-center text-xs">
            <span className="text-slate-400">Next due date: Aug 15</span>
            <button 
              onClick={() => setCurrentView('financials')}
              className="text-brand-600 hover:text-brand-800 font-bold hover:underline cursor-pointer flex items-center space-x-1"
            >
              <span>Details</span>
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Wallet Balance */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Wallet Balance</p>
              <h3 className="text-2xl font-bold font-display text-brand-900 mt-1.5 flex items-center">
                <AnimatedNumber value={walletBalance} />
              </h3>
            </div>
            <div className="p-2 bg-teal-50 rounded-xl border border-teal-100">
              <Wallet className="h-4.5 w-4.5 text-teal-600" />
            </div>
          </div>
          <div className="mt-4 pt-3.5 border-t border-slate-100 flex justify-between items-center text-xs">
            <span className="text-slate-400">Auto-refresh active</span>
            <button 
              onClick={onOpenTopUp}
              className="text-teal-600 hover:text-teal-800 font-bold hover:underline cursor-pointer flex items-center space-x-1"
            >
              <span>Top-Up →</span>
            </button>
          </div>
        </div>

        {/* Active Fines */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Fines</p>
              <h3 className="text-2xl font-bold font-display text-brand-900 mt-1.5">
                ৳{activeFinesCount > 0 ? '150' : '0'}
              </h3>
            </div>
            <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md border 
              ${activeFinesCount > 0 
                ? 'bg-amber-50 text-amber-600 border-amber-100' 
                : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
              {activeFinesCount > 0 ? '1 Fine' : 'No Fines'}
            </span>
          </div>
          <div className="mt-4 pt-3.5 border-t border-slate-100 flex justify-between items-center text-xs">
            <span className="text-slate-400">
              {activeFinesCount > 0 ? 'Overdue book fine' : 'Cleared from Library'}
            </span>
            {activeFinesCount > 0 && (
              <button 
                onClick={() => setCurrentView('fines')}
                className="text-brand-600 hover:text-brand-800 font-bold hover:underline cursor-pointer flex items-center space-x-1"
              >
                <span>Pay Fine</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* Advising Status */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Advising Status</p>
              <h3 className={`text-lg font-bold font-display mt-2.5 flex items-center space-x-1.5
                ${isAdvisingLocked ? 'text-amber-600' : 'text-emerald-600'}`}>
                {isAdvisingLocked ? (
                  <>
                    <Lock className="h-4.5 w-4.5 text-amber-500" />
                    <span>LOCKED</span>
                  </>
                ) : (
                  <>
                    <Unlock className="h-4.5 w-4.5 text-emerald-500 animate-pulse" />
                    <span>OPEN / UNLOCKED</span>
                  </>
                )}
              </h3>
            </div>
            <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md border 
              ${isAdvisingLocked ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
              Summer 2026
            </span>
          </div>
          <div className="mt-4 pt-3.5 border-t border-slate-100 flex justify-between items-center text-xs">
            <span className="text-slate-400 truncate max-w-[130px]">
              {isAdvisingLocked ? 'Clear dues to unlock' : 'Ready to register'}
            </span>
            <button 
              onClick={() => setCurrentView('advising')}
              className="text-brand-600 hover:text-brand-800 font-bold hover:underline cursor-pointer flex items-center space-x-1"
            >
              <span>Enter Advising</span>
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>

      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Installment Progress */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="font-bold font-display text-brand-900 text-sm md:text-base">Installment Progress</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Semester: Summer 2026</p>
            </div>
            <span className="text-xs text-slate-500 font-semibold bg-slate-50 border border-slate-200/50 px-3 py-1 rounded-full">
              Assessment: ৳30,500
            </span>
          </div>

          <div className="space-y-4">
            {installments.map((inst, index) => (
              <div 
                key={inst.id} 
                className={`p-4 rounded-xl border transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4
                  ${inst.status === 'PAID' 
                    ? 'bg-slate-50/50 border-slate-150' 
                    : inst.status === 'PENDING' 
                      ? 'bg-amber-50/20 border-amber-100 shadow-sm' 
                      : 'bg-slate-50/20 border-slate-200/60 opacity-60'}`}
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-slate-800">{inst.name}</span>
                    <span className={`px-2 py-0.5 text-[8px] font-extrabold uppercase rounded-full border
                      ${inst.status === 'PAID' 
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                        : inst.status === 'PENDING'
                          ? 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse'
                          : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                      {inst.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {inst.status === 'PAID' 
                      ? 'Successfully paid via Campus Wallet' 
                      : `Due: ৳${inst.amount.toLocaleString()} by ${inst.dueDate}`}
                  </p>
                </div>

                <div className="flex items-center space-x-3.5 justify-between md:justify-end">
                  <span className="text-sm font-bold text-slate-800">৳{inst.amount.toLocaleString()}</span>
                  {inst.status === 'PENDING' && (
                    <button 
                      onClick={() => onOpenPayInstallment(inst)}
                      className="bg-brand-900 hover:bg-brand-800 text-white font-bold py-1.5 px-4 rounded-lg text-xs shadow-md transition-all cursor-pointer"
                    >
                      Pay Now
                    </button>
                  )}
                  {inst.status === 'PAID' && (
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center space-x-1">
                      <span>✓ Paid</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden flex">
            <div className="bg-emerald-500 h-full" style={{ width: '34%' }}></div>
            <div className="bg-slate-200 h-full" style={{ width: '66%' }}></div>
          </div>
          <p className="text-[10px] text-slate-400 text-right font-medium">34% Paid (৳10,500 of ৳30,500 Total)</p>
        </div>

        {/* Quick Actions & Recent Activities */}
        <div className="space-y-6">
          
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 space-y-4">
            <h4 className="font-bold font-display text-brand-900 text-xs uppercase tracking-wider">Quick Actions</h4>
            
            <div className="space-y-2">
              <button 
                onClick={onOpenTopUp}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <Zap className="h-4 w-4" />
                <span>Top-Up Wallet</span>
              </button>
              <button 
                onClick={onOpenScanPay}
                className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-2.5 px-4 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Scan & Pay</span>
              </button>
              <button 
                onClick={() => setCurrentView('wallet')}
                className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 font-semibold py-2.5 px-4 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center space-x-2 border border-slate-200/60"
              >
                <span>Transaction History</span>
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-bold font-display text-brand-900 text-xs uppercase tracking-wider">Recent Activity</h4>
              <button 
                onClick={() => setCurrentView('wallet')}
                className="text-[10px] text-brand-600 font-bold hover:underline"
              >
                View All
              </button>
            </div>

            <div className="space-y-3.5">
              {activities.slice(0, 3).map((act) => (
                <div key={act.id} className="flex justify-between items-center text-xs">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg border 
                      ${act.amount > 0 
                        ? 'bg-emerald-50 border-emerald-100 text-emerald-600' 
                        : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
                      {act.amount > 0 ? <ArrowDownLeft className="h-3.5 w-3.5" /> : <ArrowUpRight className="h-3.5 w-3.5" />}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{act.description}</p>
                      <p className="text-[9px] text-slate-400 mt-0.5">{act.time}</p>
                    </div>
                  </div>
                  <span className={`font-bold ${act.amount > 0 ? 'text-emerald-600' : 'text-slate-700'}`}>
                    {act.amount > 0 ? '+' : '-'}৳{Math.abs(act.amount).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
