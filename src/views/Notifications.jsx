import React, { useState } from 'react';
import { Check, Info, AlertOctagon, Landmark, Calendar, BellOff } from 'lucide-react';

export default function Notifications({
  notifications,
  setNotifications,
  setCurrentView,
  onOpenPayFine,
  onShowToast
}) {
  const [activeFilter, setActiveFilter] = useState('All'); // 'All' | 'Unread' | 'Payments' | 'Academic'

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    onShowToast('success', 'All notifications marked as read.');
  };

  const toggleReadStatus = (id) => {
    setNotifications(prev => prev.map(n => {
      if (n.id === id) {
        return { ...n, isRead: !n.isRead };
      }
      return n;
    }));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'academic':
        return <Info className="h-4.5 w-4.5 text-brand-600" />;
      case 'payment':
        return <Landmark className="h-4.5 w-4.5 text-emerald-600" />;
      case 'fine':
        return <AlertOctagon className="h-4.5 w-4.5 text-orange-600" />;
      case 'deadline':
        return <Calendar className="h-4.5 w-4.5 text-amber-600" />;
      default:
        return <Info className="h-4.5 w-4.5 text-slate-500" />;
    }
  };

  const getIconContainerColor = (type) => {
    switch (type) {
      case 'academic':
        return 'bg-blue-50 border-blue-100';
      case 'payment':
        return 'bg-emerald-50 border-emerald-100';
      case 'fine':
        return 'bg-orange-50 border-orange-100';
      case 'deadline':
        return 'bg-amber-50 border-amber-100';
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  // Filter logic
  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Unread') return !n.isRead;
    if (activeFilter === 'Payments') return n.type === 'payment' || n.type === 'fine';
    if (activeFilter === 'Academic') return n.type === 'academic' || n.type === 'deadline';
    return true;
  });

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in-up">
      
      {/* Notifications Controls card */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h3 className="font-bold font-display text-brand-900 text-sm md:text-base">Campus Alerts Center</h3>
          <p className="text-xs text-slate-500 mt-1">Stay updated with your latest academic and financial alerts.</p>
        </div>
        
        {notifications.some(n => !n.isRead) && (
          <button 
            onClick={markAllRead}
            className="flex items-center justify-center space-x-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold py-2.5 px-4 rounded-xl text-xs transition-all cursor-pointer shadow-sm"
          >
            <Check className="h-4 w-4" />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      {/* Categories Tabs Row */}
      <div className="flex flex-wrap gap-2 text-xs font-semibold select-none">
        {['All', 'Unread', 'Payments', 'Academic'].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full border transition-all cursor-pointer
              ${activeFilter === filter 
                ? 'bg-brand-900 text-white border-brand-900 shadow-sm' 
                : 'bg-white text-slate-500 hover:text-slate-700 border-slate-200 hover:bg-slate-50'}`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Main Notifications List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
        <div className="divide-y divide-slate-100">
          {filteredNotifications.map((notif) => (
            <div 
              key={notif.id}
              onClick={() => toggleReadStatus(notif.id)}
              className={`py-4 flex items-start gap-4 transition-all duration-200 cursor-pointer rounded-xl px-3 hover:bg-slate-50/50
                ${!notif.isRead ? 'bg-slate-50/40 relative font-semibold' : 'opacity-85'}`}
            >
              {/* Unread circle badge indicator */}
              {!notif.isRead && (
                <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brand-500"></div>
              )}

              {/* Category Icon */}
              <div className={`p-2.5 border rounded-xl flex items-center justify-center ${getIconContainerColor(notif.type)}`}>
                {getIcon(notif.type)}
              </div>

              {/* Text Content */}
              <div className="flex-1 space-y-1.5">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-slate-400 uppercase tracking-wider">{notif.category}</span>
                  <span className="text-slate-400">{notif.time}</span>
                </div>
                
                <h4 className="text-xs font-bold text-brand-950 font-display">{notif.title}</h4>
                <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-2xl">{notif.message}</p>
                
                {/* Custom CTA Action triggers */}
                {!notif.isRead && notif.cta && (
                  <div className="pt-2 flex gap-2">
                    {notif.cta === 'register' && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentView('advising');
                        }}
                        className="bg-brand-900 hover:bg-brand-800 text-white font-bold py-1.5 px-3.5 rounded-lg text-[10px] cursor-pointer shadow-sm"
                      >
                        Register Now
                      </button>
                    )}
                    {notif.cta === 'pay_fine' && (
                      <>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenPayFine();
                          }}
                          className="bg-orange-500 hover:bg-orange-650 text-white font-bold py-1.5 px-3.5 rounded-lg text-[10px] cursor-pointer shadow-sm"
                        >
                          Pay Fine
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentView('fines');
                          }}
                          className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-bold py-1.5 px-3.5 rounded-lg text-[10px] cursor-pointer shadow-sm"
                        >
                          Details
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {filteredNotifications.length === 0 && (
            <div className="text-center py-16 flex flex-col items-center justify-center space-y-3.5 select-none">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 border border-slate-100">
                <BellOff className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-xs">No alerts here</h4>
              <p className="text-[11px] text-slate-400 max-w-xs leading-relaxed">
                You've cleared all alerts matching this filter category.
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
