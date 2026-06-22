import React, { useState } from 'react';
import { Search, ChevronDown, Download, Shield, ShieldAlert, Award, FileText, ArrowRightLeft } from 'lucide-react';

export default function ActivityLog({
  activities,
  onDownloadStatement
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [logType, setLogType] = useState('All'); // 'All' | 'Financial' | 'Academic' | 'Security'

  const filteredLogs = activities.filter(act => {
    const matchesSearch = act.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          act.type.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = logType === 'All' || 
                        (logType === 'Financial' && (act.type.includes('Top-Up') || act.type.includes('Payment') || act.type.includes('Paid') || act.type.includes('Installment'))) ||
                        (logType === 'Academic' && (act.type.includes('Advising') || act.type.includes('Registration'))) ||
                        (logType === 'Security' && act.type.includes('Login'));

    return matchesSearch && matchesType;
  });

  const getLogIcon = (type) => {
    if (type.includes('Top-Up') || type.includes('Paid') || type.includes('Payment')) {
      return <ArrowRightLeft className="h-4.5 w-4.5 text-brand-600" />;
    }
    if (type.includes('Advising') || type.includes('Registration') || type.includes('Fine')) {
      return <Award className="h-4.5 w-4.5 text-amber-500" />;
    }
    return <Shield className="h-4.5 w-4.5 text-slate-500" />;
  };

  const getLogBg = (type) => {
    if (type.includes('Top-Up') || type.includes('Paid') || type.includes('Payment')) {
      return 'bg-blue-50 border-blue-100';
    }
    if (type.includes('Advising') || type.includes('Registration') || type.includes('Fine')) {
      return 'bg-amber-50 border-amber-100';
    }
    return 'bg-slate-50 border-slate-200';
  };

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in-up">
      
      {/* Header controls card */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h3 className="font-bold font-display text-brand-900 text-sm md:text-base">System Logs</h3>
          <p className="text-xs text-slate-500 mt-1">Audit log records of all security, advising, and financial activities.</p>
        </div>
        
        <button 
          onClick={onDownloadStatement}
          className="flex items-center justify-center space-x-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold py-2.5 px-4 rounded-xl text-xs transition-all cursor-pointer shadow-sm"
        >
          <Download className="h-4 w-4" />
          <span>Export System Log</span>
        </button>
      </div>

      {/* Filters row */}
      <div className="flex flex-col sm:flex-row gap-3">
        
        {/* Search bar */}
        <div className="flex-1 relative">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search activities..."
            className="w-full pl-9.5 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white text-slate-800 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Categories Dropdown */}
        <div className="relative">
          <select
            className="px-3.5 py-2 pr-8 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 text-slate-700 font-semibold appearance-none cursor-pointer"
            value={logType}
            onChange={(e) => setLogType(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Financial">Financial Logs</option>
            <option value="Academic">Academic Logs</option>
            <option value="Security">Security Logs</option>
          </select>
          <ChevronDown className="absolute right-3.5 top-2.5 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
        </div>

      </div>

      {/* Activities Feed Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
        
        <div className="space-y-4">
          
          {/* Today Group */}
          <div>
            <p className="text-[10px] font-bold text-slate-450 uppercase tracking-widest mb-3.5 border-b border-slate-100 pb-1.5">
              Today
            </p>
            <div className="space-y-3.5">
              {filteredLogs.filter(l => l.time.includes('Today') || l.time.includes('10:42 AM') || l.time.includes('09:15 AM')).map(log => (
                <div key={log.id} className="p-3 bg-slate-50/50 border border-slate-150 rounded-xl flex items-center justify-between gap-4 text-xs font-semibold text-slate-650">
                  <div className="flex items-center space-x-3.5">
                    <div className={`p-2 rounded-lg border ${getLogBg(log.type)}`}>
                      {getLogIcon(log.type)}
                    </div>
                    <div>
                      <p className="text-slate-900 font-bold leading-normal">{log.description}</p>
                      <p className="text-[9px] text-slate-400 mt-0.5">{log.type}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold whitespace-nowrap">{log.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Yesterday Group */}
          <div className="pt-2">
            <p className="text-[10px] font-bold text-slate-450 uppercase tracking-widest mb-3.5 border-b border-slate-100 pb-1.5">
              Yesterday
            </p>
            <div className="space-y-3.5">
              {filteredLogs.filter(l => l.time.includes('Yesterday') || l.time.includes('03:20 PM') || l.time.includes('12:45 PM')).map(log => (
                <div key={log.id} className="p-3 bg-slate-50/50 border border-slate-150 rounded-xl flex items-center justify-between gap-4 text-xs font-semibold text-slate-650">
                  <div className="flex items-center space-x-3.5">
                    <div className={`p-2 rounded-lg border ${getLogBg(log.type)}`}>
                      {getLogIcon(log.type)}
                    </div>
                    <div>
                      <p className="text-slate-900 font-bold leading-normal">{log.description}</p>
                      <p className="text-[9px] text-slate-400 mt-0.5">{log.type}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold whitespace-nowrap">{log.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Previous Activities */}
          <div className="pt-2">
            <p className="text-[10px] font-bold text-slate-450 uppercase tracking-widest mb-3.5 border-b border-slate-100 pb-1.5">
              Earlier Logs
            </p>
            <div className="space-y-3.5">
              {filteredLogs.filter(l => !l.time.includes('Today') && !l.time.includes('Yesterday') && !l.time.includes('10:42 AM') && !l.time.includes('09:15 AM') && !l.time.includes('03:20 PM') && !l.time.includes('12:45 PM')).map(log => (
                <div key={log.id} className="p-3 bg-slate-50/50 border border-slate-150 rounded-xl flex items-center justify-between gap-4 text-xs font-semibold text-slate-650">
                  <div className="flex items-center space-x-3.5">
                    <div className={`p-2 rounded-lg border ${getLogBg(log.type)}`}>
                      {getLogIcon(log.type)}
                    </div>
                    <div>
                      <p className="text-slate-900 font-bold leading-normal">{log.description}</p>
                      <p className="text-[9px] text-slate-400 mt-0.5">{log.type}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold whitespace-nowrap">{log.time}</span>
                </div>
              ))}
            </div>
          </div>

          {filteredLogs.length === 0 && (
            <p className="text-center text-slate-400 text-xs py-8">
              No audit logs matched your search filters.
            </p>
          )}

        </div>

      </div>

    </div>
  );
}
