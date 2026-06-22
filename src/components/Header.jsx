import React from 'react';
import { Bell, Mail, ChevronDown } from 'lucide-react';

export default function Header({ 
  currentView, 
  user, 
  notificationsCount, 
  setCurrentView 
}) {
  
  // Header title mapping
  const getViewTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Student Dashboard';
      case 'financials':
        return 'Financial Account';
      case 'fines':
        return 'Fines & Clearance';
      case 'wallet':
        return 'Campus Wallet';
      case 'advising':
        return 'Course Advising & Registration';
      case 'notifications':
        return 'Central Notifications';
      case 'activitylog':
        return 'System Activity Log';
      case 'settings':
        return 'Profile & Settings';
      default:
        return 'Smart Campus Portal';
    }
  };

  return (
    <header className="bg-white border-b border-slate-200/80 px-6 py-4 flex items-center justify-between sticky top-0 z-30 select-none">
      
      {/* Page Title */}
      <div className="pl-12 md:pl-0">
        <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <span className="cursor-pointer hover:text-brand-600 transition-colors" onClick={() => setCurrentView('dashboard')}>Home</span>
          <span>/</span>
          <span className="text-brand-600">{currentView}</span>
        </div>
        <h2 className="text-lg md:text-xl font-bold font-display text-brand-900 mt-0.5 tracking-tight leading-tight">
          {getViewTitle()}
        </h2>
      </div>

      {/* Quick Action Center */}
      <div className="flex items-center space-x-3.5">
        
        {/* Messages inbox */}
        <button 
          onClick={() => setCurrentView('notifications')}
          className="p-2.5 rounded-xl border border-slate-200/80 hover:bg-slate-50 transition-colors relative cursor-pointer group"
          title="Inbox Messages"
        >
          <Mail className="h-4.5 w-4.5 text-slate-500 group-hover:text-brand-800 transition-colors" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full border border-white"></span>
        </button>

        {/* Notifications center indicator */}
        <button 
          onClick={() => setCurrentView('notifications')}
          className="p-2.5 rounded-xl border border-slate-200/80 hover:bg-slate-50 transition-colors relative cursor-pointer group"
          title="Notification Alerts"
        >
          <Bell className="h-4.5 w-4.5 text-slate-500 group-hover:text-brand-800 transition-colors" />
          {notificationsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white animate-scale">
              {notificationsCount}
            </span>
          )}
        </button>

        {/* Vertical divider */}
        <div className="h-7 w-[1px] bg-slate-200"></div>

        {/* Profile indicator */}
        <button 
          onClick={() => setCurrentView('settings')}
          className="flex items-center space-x-2.5 p-1.5 pl-2.5 pr-1.5 rounded-xl border border-slate-200/80 hover:bg-slate-50 transition-all cursor-pointer group"
        >
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-brand-900 leading-none group-hover:text-brand-600 transition-colors">
              {user?.name || 'Jahidul Islam'}
            </p>
            <p className="text-[9px] text-slate-400 font-semibold tracking-wider mt-0.5">
              ID: {user?.id || '2023-2-60-053'}
            </p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-brand-500 text-white font-bold text-sm flex items-center justify-center border border-brand-600/20 shadow-sm relative overflow-hidden">
            {/* Display Initials or Mock Avatar */}
            {user?.name ? user.name.split(' ').map(n => n[0]).join('') : 'JI'}
          </div>
        </button>

      </div>
    </header>
  );
}
