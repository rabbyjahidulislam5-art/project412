import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Auth from './views/Auth';
import Dashboard from './views/Dashboard';
import Financials from './views/Financials';
import Fines from './views/Fines';
import Wallet from './views/Wallet';
import Advising from './views/Advising';
import Notifications from './views/Notifications';
import ActivityLog from './views/ActivityLog';
import Settings from './views/Settings';

import { ShieldCheck, X, FileText, Download, Printer, Check, CreditCard, Landmark, BookOpen } from 'lucide-react';

export default function App() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // View Routing State
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Application Global States
  const [walletBalance, setWalletBalance] = useState(500);
  const [outstandingDues, setOutstandingDues] = useState(20000);
  const [activeFinesCount, setActiveFinesCount] = useState(1);
  const [isAdvisingLocked, setIsAdvisingLocked] = useState(true);
  const [advisingSubmitted, setAdvisingSubmitted] = useState(false);
  const [selectedCourses, setSelectedCourses] = useState([
    { code: 'CSE220', title: 'Data Structures', credits: 3, time: 'Mon/Wed 11:30 AM - 1:00 PM', faculty: 'Dr. Grace Hopper' },
    { code: 'MAT120', title: 'Linear Algebra', credits: 3, time: 'Tue/Thu 10:00 AM - 11:30 AM', faculty: 'Dr. Carl Gauss' },
    { code: 'CSE330', title: 'Database Systems', credits: 3, time: 'Tue/Thu 2:30 PM - 4:00 PM', faculty: 'Dr. Edgar Codd' }
  ]);

  const [installments, setInstallments] = useState([
    { id: 'inst-1', name: '1st Installment', amount: 10500, status: 'PAID', dueDate: 'Jun 15, 2026' },
    { id: 'inst-2', name: '2nd Installment', amount: 10000, status: 'PENDING', dueDate: 'Jul 15, 2026' },
    { id: 'inst-3', name: '3rd Installment', amount: 10000, status: 'UPCOMING', dueDate: 'Aug 15, 2026' }
  ]);

  const [activities, setActivities] = useState([
    { id: 'act-1', time: 'Today, 10:42 AM', type: 'Wallet Top-Up', description: 'bKash Top-up successfully received', amount: 1000, balanceAfter: 1500 },
    { id: 'act-2', time: 'Today, 09:15 AM', type: 'Fine Issued', description: 'Library Overdue Fine issued', amount: -150, balanceAfter: 500 },
    { id: 'act-3', time: 'Yesterday, 1:15 PM', type: 'QR Payment', description: 'Cafeteria Bill payment', amount: -80, balanceAfter: 650 },
    { id: 'act-4', time: 'Jun 15, 2026, 08:00 AM', type: 'Installment Paid', description: '1st Tuition Installment paid', amount: -10500, balanceAfter: 730 }
  ]);

  const [notifications, setNotifications] = useState([
    { id: 'n-1', category: 'Academic', time: '2 hours ago', title: 'Advising Open', message: 'Your registration hold has been cleared. You may now select courses for the Summer 2026 semester.', type: 'academic', isRead: false, cta: 'register' },
    { id: 'n-2', category: 'Financial', time: '5 hours ago', title: 'New Fine Issued', message: 'Library fine issued: ৳150 for overdue book "Clean Code". Please pay by June 30 to unlock advising.', type: 'fine', isRead: false, cta: 'pay_fine' },
    { id: 'n-3', category: 'Financial', time: 'Yesterday, 2:30 PM', title: 'Payment Received', message: 'Payment of ৳1,000 via bKash has been successfully credited to your wallet.', type: 'payment', isRead: true },
    { id: 'n-4', category: 'Academic', time: 'Yesterday, 9:00 AM', title: 'Upcoming Deadline', message: 'Reminder: 2nd Tuition Installment (৳10,000) for Summer 2026 is due on July 15.', type: 'deadline', isRead: true },
    { id: 'n-5', category: 'Academic', time: 'Yesterday, 8:00 AM', title: 'Registration Reminder', message: 'Don\'t forget to finalize your schedule before the drop deadline.', type: 'academic', isRead: true }
  ]);

  // Toast System State
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Modals Controller States
  const [otpModal, setOtpModal] = useState({ isOpen: false, callback: null, title: 'Security Verification', text: '' });
  const [topUpModal, setTopUpModal] = useState({ isOpen: false, step: 1, amount: '', method: '', trxId: '', addedAmount: 0 });
  const [scanPayModal, setScanPayModal] = useState({ isOpen: false });
  const [payInstallmentModal, setPayInstallmentModal] = useState({ isOpen: false, installment: null, method: 'wallet' });
  const [payFineModal, setPayFineModal] = useState({ isOpen: false });
  const [receiptModal, setReceiptModal] = useState({ isOpen: false, details: null });

  // Update advising locked state automatically when fines change
  useEffect(() => {
    setIsAdvisingLocked(activeFinesCount > 0);
  }, [activeFinesCount]);

  // Auth Callbacks
  const handleLoginSuccess = (profile) => {
    setUser(profile);
    setIsAuthenticated(true);
    setCurrentView('dashboard');
    showToast('success', `Welcome back, ${profile.name}! Secure session initiated.`);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentView('dashboard');
    showToast('info', 'Logged out successfully. Secure sessions closed.');
  };

  // OTP Universal modal verify trigger
  const triggerOtp = (title, text, callback) => {
    setOtpModal({
      isOpen: true,
      title,
      text,
      callback
    });
  };

  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');

  const handleOtpInput = (val, idx) => {
    if (isNaN(val)) return;
    const newDigits = [...otpDigits];
    newDigits[idx] = val;
    setOtpDigits(newDigits);

    if (val !== '' && idx < 5) {
      document.getElementById(`modal-otp-${idx + 1}`).focus();
    }
  };

  const handleOtpKeyDown = (e, idx) => {
    if (e.key === 'Backspace' && otpDigits[idx] === '' && idx > 0) {
      document.getElementById(`modal-otp-${idx - 1}`).focus();
      const newDigits = [...otpDigits];
      newDigits[idx - 1] = '';
      setOtpDigits(newDigits);
    }
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    const code = otpDigits.join('');
    if (code.length < 6) {
      setOtpError('Enter a 6-digit OTP code.');
      return;
    }
    // Proceed to OTP callback
    setOtpModal(prev => ({ ...prev, isOpen: false }));
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    if (otpModal.callback) otpModal.callback();
  };

  // Financial payment handlers
  const executeFinePayment = () => {
    if (walletBalance < 150) {
      showToast('error', 'Insufficient wallet balance. Please top up first.');
      return;
    }
    // Settle fine
    const newBalance = walletBalance - 150;
    setWalletBalance(newBalance);
    setActiveFinesCount(0);
    setActivities(prev => [
      {
        id: `act-${Date.now()}`,
        time: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'Fine Settlement',
        description: 'Library Overdue Fine settled',
        amount: -150,
        balanceAfter: newBalance
      },
      ...prev
    ]);
    showToast('success', 'Library fine of ৳150 paid. Advising is now unlocked!');
  };

  const executeInstallmentPayment = (inst, method) => {
    if (method === 'wallet') {
      if (walletBalance < inst.amount) {
        showToast('error', 'Insufficient wallet balance to pay tuition installment.');
        return;
      }
      const newBalance = walletBalance - inst.amount;
      setWalletBalance(newBalance);
      setOutstandingDues(prev => Math.max(0, prev - inst.amount));
      setInstallments(prev => prev.map(item => item.id === inst.id ? { ...item, status: 'PAID' } : item));
      setActivities(prev => [
        {
          id: `act-${Date.now()}`,
          time: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: 'Tuition Payment',
          description: `${inst.name} Summer 2026 tuition paid`,
          amount: -inst.amount,
          balanceAfter: newBalance
        },
        ...prev
      ]);
      showToast('success', `Successfully paid ${inst.name} of ৳${inst.amount.toLocaleString()} via Campus Wallet.`);
    } else {
      // Simulate external method payment (bKash/Nagad)
      setOutstandingDues(prev => Math.max(0, prev - inst.amount));
      setInstallments(prev => prev.map(item => item.id === inst.id ? { ...item, status: 'PAID' } : item));
      setActivities(prev => [
        {
          id: `act-${Date.now()}`,
          time: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: 'Tuition Payment',
          description: `${inst.name} tuition paid via Mobile Banking`,
          amount: -inst.amount,
          balanceAfter: walletBalance
        },
        ...prev
      ]);
      showToast('success', `Successfully paid ${inst.name} of ৳${inst.amount.toLocaleString()} via Mobile Banking.`);
    }
  };

  // Top Up flow execution
  const executeTopUp = (amount, method, trxId) => {
    const topupAmt = parseInt(amount, 10);
    const newBalance = walletBalance + topupAmt;
    setWalletBalance(newBalance);
    setActivities(prev => [
      {
        id: `act-${Date.now()}`,
        time: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'Wallet Top-Up',
        description: `Wallet top-up via ${method} (Ref: ${trxId})`,
        amount: topupAmt,
        balanceAfter: newBalance
      },
      ...prev
    ]);
    setTopUpModal(prev => ({
      ...prev,
      step: 4, // move to success step
      addedAmount: topupAmt
    }));
    showToast('success', `Successfully added ৳${topupAmt.toLocaleString()} to your campus wallet!`);
  };

  // Scan and pay cafeteria simulation
  const executeScanPay = () => {
    if (walletBalance < 80) {
      showToast('error', 'Insufficient wallet balance for cafeteria payment.');
      return;
    }
    const newBalance = walletBalance - 80;
    setWalletBalance(newBalance);
    setActivities(prev => [
      {
        id: `act-${Date.now()}`,
        time: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'QR Payment',
        description: 'Cafeteria QR payment',
        amount: -80,
        balanceAfter: newBalance
      },
      ...prev
    ]);
    showToast('success', 'Cafeteria payment of ৳80 completed successfully.');
  };

  // Advising Registration finalize
  const executeRegistration = () => {
    setAdvisingSubmitted(true);
    setActivities(prev => [
      {
        id: `act-${Date.now()}`,
        time: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'Advising Submited',
        description: 'Course registration finalized',
        amount: 0,
        balanceAfter: walletBalance
      },
      ...prev
    ]);
    showToast('success', 'Course registration for Summer 2026 submitted and verified!');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      
      {!isAuthenticated ? (
        <Auth onLoginSuccess={handleLoginSuccess} />
      ) : (
        <div className="flex-1 flex overflow-hidden">
          
          {/* Sidebar */}
          <Sidebar
            currentView={currentView}
            setCurrentView={setCurrentView}
            notificationsCount={notifications.filter(n => !n.isRead).length}
            activeFinesCount={activeFinesCount}
            isAdvisingLocked={isAdvisingLocked}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            onLogout={handleLogout}
          />

          {/* Core Panel Wrapper */}
          <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
            
            {/* Header */}
            <Header
              currentView={currentView}
              user={user}
              notificationsCount={notifications.filter(n => !n.isRead).length}
              setCurrentView={setCurrentView}
            />

            {/* Views Switch Router */}
            <main className="flex-grow">
              {currentView === 'dashboard' && (
                <Dashboard
                  user={user}
                  walletBalance={walletBalance}
                  outstandingDues={outstandingDues}
                  activeFinesCount={activeFinesCount}
                  isAdvisingLocked={isAdvisingLocked}
                  installments={installments}
                  activities={activities}
                  setCurrentView={setCurrentView}
                  onOpenTopUp={() => setTopUpModal({ isOpen: true, step: 1, amount: '', method: '', trxId: '', addedAmount: 0 })}
                  onOpenScanPay={() => setScanPayModal({ isOpen: true })}
                  onOpenPayInstallment={(inst) => setPayInstallmentModal({ isOpen: true, installment: inst, method: 'wallet' })}
                />
              )}
              {currentView === 'financials' && (
                <Financials
                  walletBalance={walletBalance}
                  outstandingDues={outstandingDues}
                  installments={installments}
                  onOpenPayInstallment={(inst) => setPayInstallmentModal({ isOpen: true, installment: inst, method: 'wallet' })}
                  onDownloadReceipt={(inst) => setReceiptModal({ isOpen: true, details: inst })}
                  onDownloadStatement={() => showToast('success', 'PDF Statement download started... Check download history.')}
                />
              )}
              {currentView === 'fines' && (
                <Fines
                  activeFinesCount={activeFinesCount}
                  onOpenPayFine={() => setPayFineModal({ isOpen: true })}
                  onShowToast={showToast}
                />
              )}
              {currentView === 'wallet' && (
                <Wallet
                  user={user}
                  walletBalance={walletBalance}
                  activities={activities}
                  onOpenTopUp={() => setTopUpModal({ isOpen: true, step: 1, amount: '', method: '', trxId: '', addedAmount: 0 })}
                  onOpenScanPay={() => setScanPayModal({ isOpen: true })}
                  onDownloadStatement={() => showToast('success', 'Transaction ledger statements generated successfully.')}
                />
              )}
              {currentView === 'advising' && (
                <Advising
                  isAdvisingLocked={isAdvisingLocked}
                  advisingSubmitted={advisingSubmitted}
                  selectedCourses={selectedCourses}
                  setSelectedCourses={setSelectedCourses}
                  onSubmitRegistration={() => triggerOtp(
                    'Academic Registration Verification',
                    'Enter the 6-digit OTP code to finalize course registration.',
                    executeRegistration
                  )}
                  onShowToast={showToast}
                />
              )}
              {currentView === 'notifications' && (
                <Notifications
                  notifications={notifications}
                  setNotifications={setNotifications}
                  setCurrentView={setCurrentView}
                  onOpenPayFine={() => setPayFineModal({ isOpen: true })}
                  onShowToast={showToast}
                />
              )}
              {currentView === 'activitylog' && (
                <ActivityLog
                  activities={activities}
                  onDownloadStatement={() => showToast('success', 'System log file exported to developer logs.')}
                />
              )}
              {currentView === 'settings' && (
                <Settings
                  user={user}
                  onUpdateUser={(updated) => setUser(prev => ({ ...prev, ...updated }))}
                  onShowToast={showToast}
                />
              )}
            </main>

          </div>
        </div>
      )}

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-55 max-w-sm w-full bg-white border border-slate-200 shadow-premium rounded-2xl p-4 flex items-start space-x-3 animate-fade-in-up">
          <div className={`p-1.5 rounded-lg text-white mt-0.5
            ${toast.type === 'success' ? 'bg-emerald-500' : toast.type === 'error' ? 'bg-red-500' : toast.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`}>
            <Check className="h-4 w-4" />
          </div>
          <div className="flex-1">
            <h5 className="text-xs font-bold text-slate-800 capitalize">{toast.type}</h5>
            <p className="text-[11px] text-slate-500 mt-1 leading-normal font-medium">{toast.message}</p>
          </div>
          <button onClick={() => setToast(null)} className="text-slate-400 hover:text-slate-650 cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* ==================== MODALS ==================== */}

      {/* UNIVERSAL OTP MODAL */}
      {otpModal.isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-premium max-w-md w-full p-6 animate-fade-in-scale space-y-6">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-50 border border-blue-150 rounded-2xl flex items-center justify-center text-brand-600 mb-4 animate-pulse">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold font-display text-brand-900">{otpModal.title}</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">{otpModal.text}</p>
            </div>

            <form onSubmit={handleOtpSubmit} className="space-y-6">
              <div className="flex justify-between gap-2.5">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`modal-otp-${idx}`}
                    type="text"
                    maxLength={1}
                    className="w-12 h-12 text-center text-lg font-bold border border-slate-250 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white text-slate-800 transition-all"
                    value={digit}
                    onChange={(e) => handleOtpInput(e.target.value, idx)}
                    onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                    required
                  />
                ))}
              </div>

              {otpError && <p className="text-xs text-red-500 font-bold text-center">{otpError}</p>}

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setOtpModal(prev => ({ ...prev, isOpen: false }));
                    setOtpDigits(['', '', '', '', '', '']);
                    setOtpError('');
                  }}
                  className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-brand-900 hover:bg-brand-800 text-white font-bold py-2.5 rounded-xl text-xs shadow-md transition-colors cursor-pointer"
                >
                  Verify & Pay
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TOP-UP MODAL */}
      {topUpModal.isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-premium max-w-md w-full relative overflow-hidden animate-fade-in-scale">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold font-display text-brand-900 text-sm">Top-Up Wallet</h3>
              <button 
                onClick={() => setTopUpModal(prev => ({ ...prev, isOpen: false }))}
                className="p-1 hover:bg-slate-200/60 rounded-lg text-slate-400 hover:text-slate-650 cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Step Wizard Track */}
            {topUpModal.step < 4 && (
              <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400">
                <span className={topUpModal.step >= 1 ? 'text-brand-600' : ''}>1. Amount</span>
                <span className={topUpModal.step >= 2 ? 'text-brand-600' : ''}>2. Method</span>
                <span className={topUpModal.step >= 3 ? 'text-brand-600' : ''}>3. Review</span>
              </div>
            )}

            {/* Step 1: Amount Selection */}
            {topUpModal.step === 1 && (
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">Select Top-up Amount</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {[500, 1000, 2000, 5000].map((amt) => (
                      <button
                        key={amt}
                        onClick={() => setTopUpModal(prev => ({ ...prev, amount: amt }))}
                        className={`py-3 px-4 rounded-xl font-bold font-display text-sm border transition-all cursor-pointer
                          ${topUpModal.amount === amt 
                            ? 'bg-brand-950 text-white border-brand-950 shadow-md' 
                            : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'}`}
                      >
                        ৳{amt.toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-150"></div>
                  </div>
                  <div className="relative flex justify-center text-[10px] uppercase font-bold">
                    <span className="bg-white px-3 text-slate-400">or enter custom</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Custom Amount (Min. ৳100)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-2 text-slate-400 font-bold">৳</span>
                    <input
                      type="number"
                      placeholder="0.00"
                      className="w-full pl-8 pr-4 py-2 text-sm border border-slate-250 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-800 font-bold"
                      value={topUpModal.amount}
                      onChange={(e) => setTopUpModal(prev => ({ ...prev, amount: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="flex gap-3.5 pt-4">
                  <button
                    onClick={() => setTopUpModal(prev => ({ ...prev, isOpen: false }))}
                    className="flex-1 border border-slate-200 py-2.5 rounded-xl text-xs font-bold text-slate-650 cursor-pointer hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (!topUpModal.amount || parseInt(topUpModal.amount, 10) < 100) {
                        showToast('error', 'Minimum top-up amount is ৳100.');
                        return;
                      }
                      setTopUpModal(prev => ({ ...prev, step: 2 }));
                    }}
                    className="flex-1 bg-brand-900 hover:bg-brand-800 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer shadow-md"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Payment Method */}
            {topUpModal.step === 2 && (
              <div className="p-6 space-y-6">
                <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Select Payment Method</h4>
                <div className="grid grid-cols-2 gap-4">
                  {['bKash', 'Nagad', 'Rocket', 'Bank Transfer'].map((m) => (
                    <button
                      key={m}
                      onClick={() => setTopUpModal(prev => ({ ...prev, method: m }))}
                      className={`p-4 rounded-xl border flex flex-col items-center justify-center space-y-2 cursor-pointer transition-all
                        ${topUpModal.method === m 
                          ? 'bg-brand-50 border-brand-500 text-brand-900 shadow-sm font-bold' 
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'}`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-black text-brand-900 text-xs">
                        {m[0]}
                      </div>
                      <span className="text-[10px] uppercase font-bold">{m}</span>
                    </button>
                  ))}
                </div>

                <div className="flex gap-3.5 pt-4">
                  <button
                    onClick={() => setTopUpModal(prev => ({ ...prev, step: 1 }))}
                    className="flex-1 border border-slate-200 py-2.5 rounded-xl text-xs font-bold text-slate-650 cursor-pointer hover:bg-slate-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => {
                      if (!topUpModal.method) {
                        showToast('error', 'Select a payment method to continue.');
                        return;
                      }
                      setTopUpModal(prev => ({ ...prev, step: 3 }));
                    }}
                    className="flex-1 bg-brand-900 hover:bg-brand-800 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer shadow-md"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Transaction Review */}
            {topUpModal.step === 3 && (
              <div className="p-6 space-y-5">
                <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Review Transaction</h4>
                
                <div className="bg-slate-50 rounded-xl p-4.5 border border-slate-200/50 space-y-2.5 text-xs font-medium text-slate-600">
                  <div className="flex justify-between">
                    <span>Top-Up Amount</span>
                    <span className="font-bold text-slate-800">৳{parseInt(topUpModal.amount, 10).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment Method</span>
                    <span className="font-bold text-slate-800">{topUpModal.method}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service Fee</span>
                    <span className="font-bold text-slate-800">৳0.00</span>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-slate-200 font-bold text-brand-900">
                    <span>Total to Pay</span>
                    <span className="text-sm font-black">৳{parseInt(topUpModal.amount, 10).toLocaleString()}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Transaction ID (TrxID)</label>
                  <input
                    type="text"
                    placeholder="e.g. 9ABCDEFGH"
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-250 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-800 font-bold"
                    value={topUpModal.trxId}
                    onChange={(e) => setTopUpModal(prev => ({ ...prev, trxId: e.target.value }))}
                  />
                  <p className="text-[9px] text-slate-400 mt-1 leading-normal">
                    Enter the payment TrxID received from your mobile banking app sms.
                  </p>
                </div>

                <div className="flex gap-3.5 pt-4">
                  <button
                    onClick={() => setTopUpModal(prev => ({ ...prev, step: 2 }))}
                    className="flex-1 border border-slate-200 py-2.5 rounded-xl text-xs font-bold text-slate-650 cursor-pointer hover:bg-slate-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => {
                      if (!topUpModal.trxId) {
                        showToast('error', 'Please enter transaction ID to verify payment.');
                        return;
                      }
                      triggerOtp(
                        'Secure Wallet Verification',
                        `Verifying wallet top-up of ৳${parseInt(topUpModal.amount, 10).toLocaleString()} via ${topUpModal.method}.`,
                        () => executeTopUp(topUpModal.amount, topUpModal.method, topUpModal.trxId)
                      );
                    }}
                    className="flex-1 bg-brand-900 hover:bg-brand-800 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer shadow-md"
                  >
                    Confirm Payment
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Success Screen */}
            {topUpModal.step === 4 && (
              <div className="p-8 text-center space-y-6">
                <div className="w-16 h-16 bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center text-emerald-500 mx-auto">
                  <Check className="h-8 w-8" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold font-display text-brand-900">Top-Up Successful!</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">Your wallet balance has been updated instantly.</p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4.5 border border-slate-200/50 space-y-3.5 text-xs text-left font-medium text-slate-650">
                  <div className="flex justify-between">
                    <span>Amount Added</span>
                    <span className="font-bold text-slate-900">৳{topUpModal.addedAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>New Wallet Balance</span>
                    <span className="font-bold text-brand-700">৳{walletBalance.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Transaction ID</span>
                    <span className="font-mono text-[10px] text-slate-500">TXN-{topUpModal.trxId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date</span>
                    <span className="text-slate-500">Today, {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <button
                    onClick={() => setTopUpModal(prev => ({ ...prev, isOpen: false }))}
                    className="w-full bg-brand-900 hover:bg-brand-800 text-white font-bold py-3 rounded-xl text-xs cursor-pointer shadow-md transition-all"
                  >
                    Back to Dashboard
                  </button>
                  <button
                    onClick={() => {
                      setTopUpModal(prev => ({ ...prev, isOpen: false }));
                      setReceiptModal({ isOpen: true, details: { name: 'Wallet Top-Up', amount: topUpModal.addedAmount } });
                    }}
                    className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl text-xs cursor-pointer transition-all shadow-sm"
                  >
                    Download Receipt
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SCAN & PAY MODAL */}
      {scanPayModal.isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-premium max-w-sm w-full p-6 animate-fade-in-scale relative space-y-6">
            
            <button 
              onClick={() => setScanPayModal(false)}
              className="absolute right-4 top-4 p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-650 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="text-center">
              <h3 className="font-bold font-display text-brand-900 text-sm">Scan & Pay</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">Point at shop QR code to pay instantly.</p>
            </div>

            {/* Simulated camera grid screen */}
            <div className="w-52 h-52 mx-auto bg-slate-100 rounded-2xl border border-slate-250 relative overflow-hidden flex items-center justify-center text-slate-400 select-none">
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-brand-500"></div>
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-brand-500"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-brand-500"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-brand-500"></div>
              
              <div className="text-center space-y-2">
                <CreditCard className="h-8 w-8 mx-auto text-brand-400 animate-pulse" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-700">QR Scanner Active</span>
              </div>
            </div>

            <div className="space-y-2 text-center text-xs">
              <a href="#" className="text-brand-600 font-bold hover:underline">Manual Entry</a>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setScanPayModal(false);
                    triggerOtp(
                      'Security Verification',
                      'Authorize scan-and-pay cafeteria bill of ৳80 from your wallet balance.',
                      executeScanPay
                    );
                  }}
                  className="bg-brand-50 text-brand-700 border border-brand-200 font-bold py-2 px-6 rounded-full hover:bg-brand-100 transition-colors cursor-pointer text-[10px] uppercase tracking-wider"
                >
                  Simulate Scan (Dev)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PAY INSTALLMENT MODAL */}
      {payInstallmentModal.isOpen && payInstallmentModal.installment && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-premium max-w-md w-full relative overflow-hidden animate-fade-in-scale">
            
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold font-display text-brand-900 text-sm">Pay Installment</h3>
              <button 
                onClick={() => setPayInstallmentModal(prev => ({ ...prev, isOpen: false }))}
                className="p-1 hover:bg-slate-250/60 rounded-lg text-slate-400 hover:text-slate-650 cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Installment Detail</p>
                <div className="mt-1.5 p-4 bg-slate-50 border border-slate-150 rounded-xl flex items-center justify-between text-xs font-semibold text-slate-700">
                  <div>
                    <h5 className="font-bold text-slate-900">{payInstallmentModal.installment.name} - Summer 2026</h5>
                    <p className="text-[10px] text-slate-400 mt-1">Due Date: {payInstallmentModal.installment.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-slate-400 uppercase tracking-wider">Amount Due</p>
                    <p className="text-sm font-black text-brand-950">৳{payInstallmentModal.installment.amount.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">Select Payment Method</h4>
                <div className="space-y-2 text-xs">
                  <label className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all
                    ${payInstallmentModal.method === 'wallet' ? 'bg-slate-50 border-brand-500 shadow-sm' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="pay_method"
                        checked={payInstallmentModal.method === 'wallet'}
                        onChange={() => setPayInstallmentModal(prev => ({ ...prev, method: 'wallet' }))}
                        className="accent-brand-600 cursor-pointer"
                      />
                      <div>
                        <p className="font-bold text-slate-800">Student Wallet</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Available Balance: ৳{walletBalance.toLocaleString()}</p>
                      </div>
                    </div>
                  </label>

                  <label className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all
                    ${payInstallmentModal.method === 'bkash' ? 'bg-slate-50 border-brand-500 shadow-sm' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="pay_method"
                        checked={payInstallmentModal.method === 'bkash'}
                        onChange={() => setPayInstallmentModal(prev => ({ ...prev, method: 'bkash' }))}
                        className="accent-brand-600 cursor-pointer"
                      />
                      <div>
                        <p className="font-bold text-slate-800">bKash / Nagad Mobile Banking</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Simulate instant gateway transfer</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Show balance changes indicator */}
              {payInstallmentModal.method === 'wallet' && (
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl flex justify-between items-center text-xs font-semibold text-slate-700">
                  <div className="text-center flex-1">
                    <p className="text-[9px] text-slate-400 uppercase">Current Balance</p>
                    <p className="font-bold text-slate-800 mt-0.5">৳{walletBalance.toLocaleString()}</p>
                  </div>
                  <span className="text-slate-400 font-bold">→</span>
                  <div className="text-center flex-1">
                    <p className="text-[9px] text-slate-400 uppercase">After Payment</p>
                    <p className={`font-bold mt-0.5 ${walletBalance >= payInstallmentModal.installment.amount ? 'text-emerald-600' : 'text-red-500'}`}>
                      ৳{Math.max(0, walletBalance - payInstallmentModal.installment.amount).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <button
                  onClick={() => setPayInstallmentModal(prev => ({ ...prev, isOpen: false }))}
                  className="flex-1 border border-slate-200 py-2.5 rounded-xl text-xs font-bold text-slate-650 cursor-pointer hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setPayInstallmentModal(prev => ({ ...prev, isOpen: false }));
                    triggerOtp(
                      'Secure Tuition Authorization',
                      `Confirming payment of ৳${payInstallmentModal.installment.amount.toLocaleString()} for ${payInstallmentModal.installment.name}.`,
                      () => executeInstallmentPayment(payInstallmentModal.installment, payInstallmentModal.method)
                    );
                  }}
                  className="flex-1 bg-brand-900 hover:bg-brand-800 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer shadow-md"
                >
                  Pay ৳{payInstallmentModal.installment.amount.toLocaleString()} Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PAY FINE MODAL */}
      {payFineModal.isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-premium max-w-md w-full relative overflow-hidden animate-fade-in-scale">
            
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold font-display text-brand-900 text-sm">Pay Fine</h3>
              <button 
                onClick={() => setPayFineModal(prev => ({ ...prev, isOpen: false, confirmCheck: false }))}
                className="p-1 hover:bg-slate-250/60 rounded-lg text-slate-400 hover:text-slate-650 cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="space-y-4 text-xs font-medium text-slate-650">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-semibold">Fine Type</span>
                  <span className="font-bold text-slate-800">Library Overdue Fine</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-semibold">Overdue Book</span>
                  <span className="font-bold text-slate-800">Clean Code</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-semibold">Days Overdue</span>
                  <span className="font-bold text-red-500 font-bold">15 Days Late</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-100 font-bold text-brand-900">
                  <span>Fine Amount</span>
                  <span className="text-sm font-black text-red-600">৳150</span>
                </div>
              </div>

              {/* Balance Changes block */}
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl flex justify-between items-center text-xs font-semibold text-slate-700">
                <div className="text-center flex-1">
                  <p className="text-[9px] text-slate-400 uppercase">Current Balance</p>
                  <p className="font-bold text-slate-800 mt-0.5">৳{walletBalance.toLocaleString()}</p>
                </div>
                <span className="text-slate-400 font-bold">→</span>
                <div className="text-center flex-1">
                  <p className="text-[9px] text-slate-400 uppercase">After Payment</p>
                  <p className={`font-bold mt-0.5 ${walletBalance >= 150 ? 'text-emerald-600' : 'text-red-500'}`}>
                    ৳{Math.max(0, walletBalance - 150).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Confirm Checkbox */}
              <label className="flex items-start space-x-3.5 text-xs text-slate-500 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={payFineModal.confirmCheck}
                  onChange={(e) => setPayFineModal(prev => ({ ...prev, confirmCheck: e.target.checked }))}
                  className="mt-0.5 accent-brand-600 cursor-pointer"
                />
                <span>I confirm authorizing ৳150 fine debit from my digital wallet.</span>
              </label>

              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <button
                  onClick={() => setPayFineModal(prev => ({ ...prev, isOpen: false, confirmCheck: false }))}
                  className="flex-1 border border-slate-200 py-2.5 rounded-xl text-xs font-bold text-slate-650 cursor-pointer hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!payFineModal.confirmCheck) {
                      showToast('error', 'Check the confirmation box to authorize payment.');
                      return;
                    }
                    setPayFineModal(prev => ({ ...prev, isOpen: false, confirmCheck: false }));
                    triggerOtp(
                      'Secure Fine Authorization',
                      'Verifying payment of ৳150 overdue library fine to unlock course advising.',
                      executeFinePayment
                    );
                  }}
                  className="flex-1 bg-brand-900 hover:bg-brand-800 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer shadow-md"
                >
                  Pay ৳150 Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RECEIPT / PRINT MODAL */}
      {receiptModal.isOpen && receiptModal.details && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-250 shadow-premium max-w-lg w-full relative overflow-hidden animate-fade-in-scale select-none">
            
            <div className="p-4.5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold font-display text-brand-900 text-sm">Download Receipt</h3>
              <button 
                onClick={() => setReceiptModal({ isOpen: false, details: null })}
                className="p-1 hover:bg-slate-200/60 rounded-lg text-slate-400 hover:text-slate-650 cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Printable Area Layout */}
            <div className="p-6 md:p-8 space-y-6 text-slate-600 text-xs font-medium" id="receipt-print-area">
              <div className="flex justify-between items-start border-b border-slate-200 pb-5">
                <div>
                  <h3 className="text-base font-bold text-brand-900 font-display leading-tight">East West University</h3>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider">Campus Account Ledger Receipt</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] text-slate-400 uppercase">Receipt No</p>
                  <p className="font-bold text-slate-800 mt-0.5">RC-{receiptModal.details.id || Math.floor(Math.random() * 900000 + 100000)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-medium text-slate-500 pb-5 border-b border-slate-100">
                <div>
                  <p className="text-[9px] text-slate-450 uppercase">Student Name</p>
                  <p className="font-bold text-slate-800 mt-0.5">{user?.name}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-450 uppercase">Student ID</p>
                  <p className="font-bold text-slate-800 mt-0.5">{user?.id}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-450 uppercase">Department</p>
                  <p className="font-bold text-slate-800 mt-0.5">{user?.department}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-450 uppercase">Transaction Date</p>
                  <p className="font-bold text-slate-800 mt-0.5">Jun 23, 2026</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between font-bold text-slate-400 uppercase tracking-wider text-[9px]">
                  <span>Description</span>
                  <span>Amount</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold text-slate-850">
                  <span>{receiptModal.details.name || 'Summer 2026 Fees'}</span>
                  <span>৳{(receiptModal.details.amount || 10500).toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 flex justify-between items-center font-bold text-brand-900">
                <span className="text-[10px] uppercase">Paid Total (Net of Taxes)</span>
                <span className="text-base font-black">৳{(receiptModal.details.amount || 10500).toLocaleString()}</span>
              </div>
            </div>

            {/* Print action footer */}
            <div className="p-4.5 bg-slate-50 border-t border-slate-100 flex gap-3">
              <button
                onClick={() => {
                  showToast('success', 'Sending receipt to print manager...');
                  window.print();
                }}
                className="flex-1 flex items-center justify-center space-x-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer shadow-sm"
              >
                <Printer className="h-4 w-4" />
                <span>Print Copy</span>
              </button>
              <button
                onClick={() => {
                  showToast('success', 'PDF file receipt downloaded successfully.');
                  setReceiptModal({ isOpen: false, details: null });
                }}
                className="flex-1 bg-brand-900 hover:bg-brand-800 text-white font-bold py-2.5 rounded-xl text-xs shadow-md transition-colors cursor-pointer flex items-center justify-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Save PDF</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
