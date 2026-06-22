import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Shield, Mail, Key, BookOpen, GraduationCap, ChevronDown } from 'lucide-react';

export default function Auth({ onLoginSuccess }) {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup' | 'forgot' | 'verify'
  
  // Login Form States
  const [loginId, setLoginId] = useState('2023-2-60-053');
  const [loginPassword, setLoginPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Signup Form States
  const [signupForm, setSignupForm] = useState({
    firstName: '',
    lastName: '',
    studentId: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: ''
  });
  const [signupError, setSignupError] = useState('');

  // Forgot Password State
  const [resetId, setResetId] = useState('');
  const [resetError, setResetError] = useState('');

  // Verify Email States
  const [otpCode, setOtpCode] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [verifyError, setVerifyError] = useState('');

  // OTP Countdown timer
  useEffect(() => {
    let interval = null;
    if (authMode === 'verify' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [authMode, timer]);

  // Handle Login Submit
  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginId.trim() || !loginPassword) {
      setLoginError('Student ID and password are required');
      return;
    }
    // Hardcoded credentials match
    if (loginId === '2023-2-60-053' && loginPassword === 'password') {
      setLoginError('');
      // Open OTP panel for login verification
      setAuthMode('verify');
      setTimer(60);
    } else if (loginId && loginPassword) {
      // Simulate login for any user, but warn if it's not the default test one
      setLoginError('');
      setAuthMode('verify');
      setTimer(60);
    } else {
      setLoginError('Invalid credentials. Use ID: 2023-2-60-053 & Password: password');
    }
  };

  // Handle Signup Submit
  const handleSignup = (e) => {
    e.preventDefault();
    const { firstName, lastName, studentId, email, password, confirmPassword, department } = signupForm;
    
    if (!firstName || !lastName || !studentId || !email || !password || !confirmPassword || !department) {
      setSignupError('All fields are required');
      return;
    }
    if (password !== confirmPassword) {
      setSignupError('Passwords do not match');
      return;
    }
    setSignupError('');
    // Go to verification screen
    setAuthMode('verify');
    setTimer(60);
  };

  // Handle Forgot Password
  const handleForgot = (e) => {
    e.preventDefault();
    if (!resetId) {
      setResetError('Please enter your Student ID');
      return;
    }
    setResetError('');
    setAuthMode('verify');
    setTimer(60);
  };

  // Handle OTP Submission
  const handleVerifyOtp = (e) => {
    if (e) e.preventDefault();
    const code = otpCode.join('');
    if (code.length < 6) {
      setVerifyError('Please enter a 6-digit code');
      return;
    }
    setVerifyError('');
    // Proceed to success
    onLoginSuccess({
      name: signupForm.firstName ? `${signupForm.firstName} ${signupForm.lastName}` : 'Jahidul Islam',
      id: signupForm.studentId || loginId || '2023-2-60-053',
      department: signupForm.department || 'CSE Department',
      email: signupForm.email || 'j***@std.ewu.edu.bd'
    });
  };

  // OTP digit navigation helper
  const handleOtpChange = (value, index) => {
    if (isNaN(value)) return;
    const newOtp = [...otpCode];
    newOtp[index] = value;
    setOtpCode(newOtp);

    // Auto-focus next input
    if (value !== '' && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
    
    // Auto submit if complete
    if (newOtp.every(val => val !== '')) {
      // Simulate verification after a brief delay
      setTimeout(() => {
        onLoginSuccess({
          name: signupForm.firstName ? `${signupForm.firstName} ${signupForm.lastName}` : 'Jahidul Islam',
          id: signupForm.studentId || loginId || '2023-2-60-053',
          department: signupForm.department || 'CSE Department',
          email: signupForm.email || 'j***@std.ewu.edu.bd'
        });
      }, 500);
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === 'Backspace' && otpCode[index] === '' && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) {
        prevInput.focus();
        const newOtp = [...otpCode];
        newOtp[index - 1] = '';
        setOtpCode(newOtp);
      }
    }
  };

  const resendCode = () => {
    setTimer(60);
    setVerifyError('');
    setOtpCode(['', '', '', '', '', '']);
    // focus first otp element
    setTimeout(() => {
      const el = document.getElementById('otp-0');
      if (el) el.focus();
    }, 100);
  };

  return (
    <div className="min-height-screen flex flex-col md:flex-row w-full bg-slate-50 font-sans">
      
      {/* Decorative Branding Panel */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 p-8 md:p-16 flex flex-col justify-between text-white relative overflow-hidden select-none min-h-[320px] md:min-h-screen">
        
        {/* Dynamic decorative backdrop bubbles */}
        <div className="absolute top-[-20%] left-[-20%] w-[60%] aspect-square rounded-full bg-blue-500/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] aspect-square rounded-full bg-teal-500/10 blur-[120px]"></div>
        
        {/* Top Branding Header */}
        <div className="flex items-center space-x-3 z-10">
          <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
            <GraduationCap className="h-7 w-7 text-teal-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white leading-none font-display">Smart Campus</h1>
            <p className="text-[10px] text-teal-300 font-semibold tracking-wider uppercase mt-1">East West University</p>
          </div>
        </div>

        {/* Center Graphic/Welcome message */}
        <div className="my-auto py-12 z-10 max-w-md">
          <div className="inline-block p-1.5 px-3 rounded-full bg-teal-500/20 border border-teal-500/30 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-6">
            Secure Academic Portal
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight font-display mb-4 text-white leading-[1.15]">
            Access your digital concierge.
          </h2>
          <p className="text-brand-200 text-sm md:text-base font-normal leading-relaxed">
            Manage your academic journey with enterprise-grade security. Pay fees, advise courses, and track campus expenses from a single hub.
          </p>
        </div>

        {/* Bottom Metadata */}
        <div className="z-10 flex flex-col md:flex-row md:items-center justify-between border-t border-white/10 pt-6 text-xs text-brand-300 gap-2">
          <p>© 2026 East West University. All rights reserved.</p>
          <div className="flex space-x-4">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Support</span>
          </div>
        </div>
      </div>

      {/* Action / Form Panel */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-6 md:p-12 lg:p-20 bg-slate-50 min-h-[500px]">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200/80 shadow-premium p-8 animate-fade-in-scale">
          
          {/* LOGIN MODE */}
          {authMode === 'login' && (
            <div>
              <div className="text-center mb-8">
                <div className="mx-auto w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center border border-brand-100 mb-4">
                  <Shield className="h-6 w-6 text-brand-600" />
                </div>
                <h3 className="text-2xl font-bold font-display text-brand-900">Sign in to your portal</h3>
                <p className="text-slate-500 text-xs mt-1">Enter your East West University credentials</p>
              </div>

              {loginError && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-semibold border border-red-100 flex items-center space-x-2">
                  <span>⚠</span>
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-brand-800 tracking-wider uppercase mb-1.5" htmlFor="loginId">
                    Student ID
                  </label>
                  <input
                    id="loginId"
                    type="text"
                    placeholder="YYYY-S-60-NNN"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm bg-slate-50 focus:bg-white transition-all text-slate-800 font-medium"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Demo ID: 2023-2-60-053</p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-bold text-brand-800 tracking-wider uppercase" htmlFor="loginPass">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setAuthMode('forgot')}
                      className="text-xs text-brand-600 font-semibold hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="loginPass"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm bg-slate-50 focus:bg-white transition-all text-slate-800 font-medium"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-900 hover:bg-brand-800 text-white font-semibold py-3 px-4 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm flex items-center justify-center space-x-2 cursor-pointer mt-6"
                >
                  <span>Sign In</span>
                </button>
              </form>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-3 text-slate-400 font-semibold">or</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onLoginSuccess({
                  name: 'Jahidul Islam',
                  id: '2023-2-60-053',
                  department: 'CSE Department',
                  email: 'j***@std.ewu.edu.bd'
                })}
                className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-2.5 px-4 rounded-xl transition-all text-sm flex items-center justify-center space-x-2.5 cursor-pointer"
              >
                <img src="https://lh3.googleusercontent.com/COxitCcgCT10PIISsdgbo8Y-cQ9VBg4ESmg5qWY-54ZXZbhVf3Vp1McZfR25qy46HM9a2o2CqSIty100XPxK12M8=" alt="Google" className="h-4 w-4 object-contain" onError={(e) => {
                  e.target.style.display = 'none';
                }} />
                <span>Sign in with Google</span>
              </button>

              <div className="text-center mt-6 text-sm text-slate-500">
                Don't have an account?{' '}
                <button onClick={() => setAuthMode('signup')} className="text-brand-600 font-bold hover:underline">
                  Sign Up
                </button>
              </div>
            </div>
          )}

          {/* SIGNUP MODE */}
          {authMode === 'signup' && (
            <div>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold font-display text-brand-900">Create a New Account</h3>
                <p className="text-slate-500 text-xs mt-1">It's quick and easy.</p>
              </div>

              {signupError && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-semibold border border-red-100 flex items-center space-x-2 animate-pulse">
                  <span>⚠</span>
                  <span>{signupError}</span>
                </div>
              )}

              <form onSubmit={handleSignup} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1" htmlFor="signupFn">
                      First Name
                    </label>
                    <input
                      id="signupFn"
                      type="text"
                      placeholder="John"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white transition-all text-slate-800"
                      value={signupForm.firstName}
                      onChange={(e) => setSignupForm({...signupForm, firstName: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1" htmlFor="signupLn">
                      Last Name
                    </label>
                    <input
                      id="signupLn"
                      type="text"
                      placeholder="Doe"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white transition-all text-slate-800"
                      value={signupForm.lastName}
                      onChange={(e) => setSignupForm({...signupForm, lastName: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1" htmlFor="signupId">
                    Student ID
                  </label>
                  <input
                    id="signupId"
                    type="text"
                    placeholder="2023-2-60-053"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white transition-all text-slate-800 font-medium"
                    value={signupForm.studentId}
                    onChange={(e) => setSignupForm({...signupForm, studentId: e.target.value})}
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1" htmlFor="signupEmail">
                    University Email
                  </label>
                  <input
                    id="signupEmail"
                    type="email"
                    placeholder="student@std.ewu.edu.bd"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white transition-all text-slate-800"
                    value={signupForm.email}
                    onChange={(e) => setSignupForm({...signupForm, email: e.target.value})}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1" htmlFor="signupPass">
                      Password
                    </label>
                    <input
                      id="signupPass"
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white transition-all"
                      value={signupForm.password}
                      onChange={(e) => setSignupForm({...signupForm, password: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1" htmlFor="signupPassConf">
                      Confirm Password
                    </label>
                    <input
                      id="signupPassConf"
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white transition-all"
                      value={signupForm.confirmPassword}
                      onChange={(e) => setSignupForm({...signupForm, confirmPassword: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1">
                    Department
                  </label>
                  <div className="relative">
                    <select
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white transition-all text-slate-800 appearance-none font-medium cursor-pointer"
                      value={signupForm.department}
                      onChange={(e) => setSignupForm({...signupForm, department: e.target.value})}
                      required
                    >
                      <option value="">Select Department</option>
                      <option value="Computer Science & Engineering">Computer Science & Engineering (CSE)</option>
                      <option value="Electrical & Electronic Engineering">Electrical & Electronic Engineering (EEE)</option>
                      <option value="Business Administration">Business Administration (BBA)</option>
                      <option value="Pharmacy">Pharmacy</option>
                      <option value="English">English</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-2.5 h-4.5 w-4.5 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 leading-normal">
                  By clicking Sign Up, you agree to our <a href="#" className="text-brand-600 font-bold hover:underline">Terms</a>, <a href="#" className="text-brand-600 font-bold hover:underline">Data Policy</a> and <a href="#" className="text-brand-600 font-bold hover:underline">Cookies Policy</a>.
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-900 hover:bg-brand-800 text-white font-semibold py-2.5 px-4 rounded-xl shadow-md transition-all text-xs flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Sign Up</span>
                </button>
              </form>

              <div className="text-center mt-6 text-xs text-slate-500">
                Already have an account?{' '}
                <button onClick={() => setAuthMode('login')} className="text-brand-600 font-bold hover:underline">
                  Log In
                </button>
              </div>
            </div>
          )}

          {/* FORGOT PASSWORD MODE */}
          {authMode === 'forgot' && (
            <div>
              <div className="text-center mb-8">
                <div className="mx-auto w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100 mb-4 animate-bounce">
                  <Key className="h-6 w-6 text-brand-600" />
                </div>
                <h3 className="text-2xl font-bold font-display text-brand-900">Reset Password</h3>
                <p className="text-slate-500 text-xs mt-1">Enter your Student ID to receive a verification OTP.</p>
              </div>

              {resetError && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-semibold border border-red-100">
                  {resetError}
                </div>
              )}

              <form onSubmit={handleForgot} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-brand-800 tracking-wider uppercase mb-1.5" htmlFor="resetId">
                    Student ID
                  </label>
                  <input
                    id="resetId"
                    type="text"
                    placeholder="e.g. 2023-2-60-053"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm bg-slate-50 focus:bg-white transition-all text-slate-800 font-medium"
                    value={resetId}
                    onChange={(e) => setResetId(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-900 hover:bg-brand-800 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition-all text-sm flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Send OTP ▷</span>
                </button>
              </form>

              <div className="text-center mt-6 text-sm">
                <button onClick={() => setAuthMode('login')} className="text-slate-500 font-bold hover:text-brand-600 transition-colors">
                  ← Back to Login
                </button>
              </div>
            </div>
          )}

          {/* VERIFY OTP MODE */}
          {authMode === 'verify' && (
            <div>
              <div className="text-center mb-8">
                <div className="mx-auto w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center border border-teal-100 mb-4">
                  <Mail className="h-6 w-6 text-brand-600 animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold font-display text-brand-900">Verify Your Email</h3>
                <p className="text-slate-500 text-xs mt-1.5 leading-normal">
                  We've sent a 6-digit verification code to <span className="font-semibold text-slate-700">j***@std.ewu.edu.bd</span>
                </p>
              </div>

              {verifyError && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-semibold border border-red-100">
                  {verifyError}
                </div>
              )}

              <form onSubmit={handleVerifyOtp} className="space-y-6">
                <div className="flex justify-between gap-2.5">
                  {otpCode.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-${idx}`}
                      type="text"
                      maxLength={1}
                      className="w-12 h-12 text-center text-lg font-bold border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white text-slate-800 transition-all"
                      value={digit}
                      onChange={(e) => handleOtpChange(e.target.value, idx)}
                      onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                      required
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-900 hover:bg-brand-800 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition-all text-sm flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Verify OTP</span>
                </button>
              </form>

              <div className="text-center mt-6 text-xs text-slate-500">
                {timer > 0 ? (
                  <p>Resend Code in <span className="font-semibold text-brand-600">{`00:${timer.toString().padStart(2, '0')}`}</span></p>
                ) : (
                  <button onClick={resendCode} className="text-brand-600 font-bold hover:underline cursor-pointer">
                    ⟳ Resend Code
                  </button>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
      
    </div>
  );
}
