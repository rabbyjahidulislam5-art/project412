import React from 'react';
import { Download, AlertTriangle, FileText, ChevronDown, CheckCircle } from 'lucide-react';

export default function Financials({
  walletBalance,
  outstandingDues,
  installments,
  onOpenPayInstallment,
  onDownloadReceipt,
  onDownloadStatement
}) {
  const totalDue = 30500;
  const totalPaid = totalDue - outstandingDues;
  const progressPercent = Math.round((totalPaid / totalDue) * 100);

  // SVG circular progress properties
  const radius = 60;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in-up">
      
      {/* Top Ledger Header Card */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h3 className="font-bold font-display text-brand-900 text-sm md:text-base">Financial Assessment</h3>
          <p className="text-xs text-slate-500 mt-1">Manage your tuition, fees, and installment schedule.</p>
        </div>
        <button 
          onClick={onDownloadStatement}
          className="flex items-center space-x-2 bg-brand-900 hover:bg-brand-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-md transition-all cursor-pointer"
        >
          <Download className="h-4 w-4" />
          <span>Download Statement</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4.5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Assessment</p>
          <p className="text-xl font-bold font-display text-slate-700 mt-1">৳{totalDue.toLocaleString()}</p>
        </div>
        <div className="bg-white p-4.5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Paid</p>
          <p className="text-xl font-bold font-display text-emerald-600 mt-1 flex items-center gap-1.5">
            <span>৳{totalPaid.toLocaleString()}</span>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </p>
        </div>
        <div className="bg-white p-4.5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Outstanding Dues</p>
          <p className="text-xl font-bold font-display text-red-600 mt-1">৳{outstandingDues.toLocaleString()}</p>
        </div>
        <div className="bg-white p-4.5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Payment Progress</p>
          <div className="flex items-center space-x-2.5 mt-2">
            <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-brand-500 h-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <span className="text-xs font-bold text-slate-600">{progressPercent}%</span>
          </div>
        </div>
      </div>

      {/* Breakdown and Plans Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Fee Breakdown Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-bold font-display text-brand-900 text-sm md:text-base mb-6 pb-2.5 border-b border-slate-100">
              Fee Breakdown
            </h4>
            
            {/* Circular Ring Progress inside Fee Breakdown */}
            <div className="flex justify-center items-center my-6 relative select-none">
              <svg className="w-36 h-36 transform -rotate-90">
                {/* Track Ring */}
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  stroke="#f1f5f9"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                />
                {/* Colored Ring */}
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  stroke="#0ea5e9"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-brand-900 tracking-tight leading-none">{progressPercent}%</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase mt-1">Paid</span>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
                  <span>Tuition Fee</span>
                </span>
                <span className="font-bold text-slate-700">৳28,000</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-teal-500 rounded-full"></span>
                  <span>Development Fee</span>
                </span>
                <span className="font-bold text-slate-700">৳2,000</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-amber-500 rounded-full"></span>
                  <span>Library Fee</span>
                </span>
                <span className="font-bold text-slate-700">৳500</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-between items-center text-xs mt-6">
            <span className="font-bold text-brand-900">Total Assessment</span>
            <span className="font-black text-brand-900 text-sm">৳{totalDue.toLocaleString()}</span>
          </div>
        </div>

        {/* Installment Plan Cards */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6 pb-2.5 border-b border-slate-100">
              <h4 className="font-bold font-display text-brand-900 text-sm md:text-base">Installment Plan</h4>
              <a href="#" className="text-[10px] text-brand-600 font-bold hover:underline">View Policy →</a>
            </div>

            <div className="space-y-4">
              {installments.map((inst) => (
                <div 
                  key={inst.id} 
                  className={`p-4.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200
                    ${inst.status === 'PAID' 
                      ? 'bg-slate-50/50 border-slate-200/60' 
                      : inst.status === 'PENDING'
                        ? 'bg-white border-amber-200 shadow-sm relative overflow-hidden'
                        : 'bg-slate-50/20 border-slate-200/40 opacity-60'}`}
                >
                  {inst.status === 'PENDING' && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>
                  )}
                  
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-brand-900">{inst.name}</span>
                      <span className={`px-2 py-0.5 text-[8px] font-extrabold uppercase rounded-full border
                        ${inst.status === 'PAID' 
                          ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                          : inst.status === 'PENDING'
                            ? 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse'
                            : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                        {inst.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1.5 mt-2.5 text-[10px] text-slate-500 font-medium">
                      {inst.status === 'PAID' ? (
                        <span className="text-emerald-600 font-semibold">Paid via Wallet</span>
                      ) : (
                        <>
                          {inst.status === 'PENDING' && <AlertTriangle className="h-3 w-3 text-amber-500" />}
                          <span>Due Date: {inst.dueDate}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <span className="text-sm font-bold text-brand-900">৳{inst.amount.toLocaleString()}</span>
                    {inst.status === 'PENDING' ? (
                      <button
                        onClick={() => onOpenPayInstallment(inst)}
                        className="bg-brand-900 hover:bg-brand-800 text-white font-bold py-1.5 px-4.5 rounded-lg text-xs shadow-md cursor-pointer transition-all hover:scale-102"
                      >
                        Pay Now
                      </button>
                    ) : inst.status === 'PAID' ? (
                      <button
                        onClick={() => onDownloadReceipt(inst)}
                        className="text-xs text-brand-600 hover:text-brand-800 font-bold hover:underline cursor-pointer flex items-center space-x-1 border border-brand-200 hover:border-brand-500 px-3 py-1 rounded-lg bg-white shadow-sm"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Receipt</span>
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400 font-bold">Locked</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Payment History List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
        <h4 className="font-bold font-display text-brand-900 text-sm mb-5">Payment History</h4>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors font-medium text-slate-600">
                <td className="py-3.5 px-4">Jun 01, 2026</td>
                <td className="py-3.5 px-4 font-bold text-slate-800">1st Installment Summer 2026</td>
                <td className="py-3.5 px-4">Student Wallet</td>
                <td className="py-3.5 px-4 text-right font-bold text-emerald-600">৳10,500</td>
                <td className="py-3.5 px-4 text-center">
                  <button 
                    onClick={() => onDownloadReceipt({ id: 'inst-1', name: '1st Installment' })}
                    className="p-1.5 text-brand-600 hover:text-brand-900 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
                    title="Download Receipt"
                  >
                    <FileText className="h-4 w-4" />
                  </button>
                </td>
              </tr>
              {outstandingDues < 20000 && (
                <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors font-medium text-slate-600">
                  <td className="py-3.5 px-4">Today</td>
                  <td className="py-3.5 px-4 font-bold text-slate-800">2nd Installment Summer 2026</td>
                  <td className="py-3.5 px-4">Student Wallet</td>
                  <td className="py-3.5 px-4 text-right font-bold text-emerald-600">৳10,000</td>
                  <td className="py-3.5 px-4 text-center">
                    <button 
                      onClick={() => onDownloadReceipt({ id: 'inst-2', name: '2nd Installment' })}
                      className="p-1.5 text-brand-600 hover:text-brand-900 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
                      title="Download Receipt"
                    >
                      <FileText className="h-4 w-4" />
                    </button>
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
