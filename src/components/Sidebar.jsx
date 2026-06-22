import React from 'react';
import { LayoutDashboard, CreditCard, AlertOctagon, Wallet, GraduationCap, Bell, ClipboardList, Settings, LifeBuoy, LogOut, Menu, X } from 'lucide-react';

export default function Sidebar({ 
  currentView, 
  setCurrentView, 
  notificationsCount, 
  activeFinesCount, 
  isAdvisingLocked,
  sidebarOpen, 
  setSidebarOpen,
  onLogout 
}) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'financials', label: 'Financials', icon: CreditCard },
    { id: 'fines', label: 'Fines', icon: AlertOctagon, badge: activeFinesCount > 0 ? activeFinesCount : null, badgeColor: 'bg-orange-500' },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'advising', label: 'Advising', icon: GraduationCap, badge: isAdvisingLocked ? 'LOCKED' : null, badgeColor: 'bg-amber-500/20 text-amber-600 border border-amber-500/30 font-bold text-[8px] px-1.5' },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: notificationsCount > 0 ? notificationsCount : null, badgeColor: 'bg-red-500' },
    { id: 'activitylog', label: 'Activity Log', icon: ClipboardList },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNav = (viewId) => {
    setCurrentView(viewId);
    setSidebarOpen(false); // Close mobile sidebar on navigate
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 bg-brand-900 text-white rounded-xl shadow-lg border border-brand-800 focus:outline-none flex items-center justify-center cursor-pointer hover:bg-brand-800 transition-colors"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Backdrop overlay for Mobile */}
      {sidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 transition-all duration-300"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar Wrapper */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 bg-brand-900 text-white w-64 z-45 transition-transform duration-300 transform border-r border-brand-800/50 flex flex-col justify-between 
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0 md:static`}
      >
        {/* Top Header */}
        <div className="p-6 border-b border-brand-800/40 flex items-center space-x-3">
          <div className="p-1.5 bg-teal-500 rounded-lg">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="font-extrabold text-sm tracking-tight text-white leading-none font-display">Smart Campus</h2>
            <p className="text-[9px] text-teal-400 font-semibold uppercase mt-0.5 tracking-widest">Secure Student Portal</p>
          </div>
        </div>

        {/* Scrollable Navigation Menu */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer group
                  ${isActive 
                    ? 'bg-brand-800 text-teal-400 shadow-md font-bold' 
                    : 'text-brand-200 hover:bg-brand-800/40 hover:text-white'}`}
              >
                <div className="flex items-center space-x-3.5">
                  <Icon className={`h-4.5 w-4.5 transition-transform group-hover:scale-110 duration-200 ${isActive ? 'text-teal-400' : 'text-brand-300'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-0.5 text-[9px] rounded-full font-bold leading-none ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Panel Actions */}
        <div className="p-5 border-t border-brand-800/40 space-y-4">
          <button
            onClick={() => handleNav('financials')}
            className="w-full bg-teal-500 hover:bg-teal-400 text-brand-900 font-extrabold py-2.5 px-4 rounded-xl text-xs shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>Payment Center</span>
          </button>
          
          <div className="space-y-1">
            <button
              onClick={() => handleNav('settings')}
              className="w-full flex items-center space-x-3.5 px-4 py-2 text-xs font-semibold text-brand-200 hover:text-white transition-colors cursor-pointer"
            >
              <LifeBuoy className="h-4.5 w-4.5 text-brand-300" />
              <span>Support</span>
            </button>
            <button
              onClick={onLogout}
              className="w-full flex items-center space-x-3.5 px-4 py-2 text-xs font-semibold text-brand-200 hover:text-red-400 transition-colors cursor-pointer"
            >
              <LogOut className="h-4.5 w-4.5 text-brand-300" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
