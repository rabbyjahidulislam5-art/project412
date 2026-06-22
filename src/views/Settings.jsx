import React, { useState } from 'react';
import { User, Shield, Laptop, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Settings({
  user,
  onUpdateUser,
  onShowToast
}) {
  // Profile states
  const [profileName, setProfileName] = useState(user?.name || 'Jahidul Islam');
  const [profileDept, setProfileDept] = useState(user?.department || 'Computer Science & Engineering');

  // Security password states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: 'Weak', color: 'bg-red-500' });

  const evaluatePasswordStrength = (val) => {
    setNewPassword(val);
    if (!val) {
      setPasswordStrength({ score: 0, label: 'Weak', color: 'bg-red-500' });
      return;
    }
    let score = 0;
    if (val.length >= 6) score += 1;
    if (val.length >= 10) score += 1;
    if (/[A-Z]/.test(val)) score += 1;
    if (/[0-9]/.test(val)) score += 1;
    if (/[^A-Za-z0-9]/.test(val)) score += 1;

    let label = 'Weak';
    let color = 'bg-red-500';
    if (score >= 4) {
      label = 'Strong';
      color = 'bg-emerald-500';
    } else if (score >= 2) {
      label = 'Fair';
      color = 'bg-amber-500';
    }
    setPasswordStrength({ score, label, color });
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    onUpdateUser({
      name: profileName,
      department: profileDept
    });
    onShowToast('success', 'Profile details updated successfully!');
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (currentPassword !== 'password') {
      onShowToast('error', 'Incorrect current password!');
      return;
    }
    if (newPassword !== confirmPassword) {
      onShowToast('error', 'Passwords do not match!');
      return;
    }
    if (newPassword.length < 6) {
      onShowToast('error', 'Password must be at least 6 characters long!');
      return;
    }
    onShowToast('success', 'Password updated successfully!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordStrength({ score: 0, label: 'Weak', color: 'bg-red-500' });
  };

  const handleSignOutSessions = () => {
    onShowToast('success', 'Successfully signed out of all other active sessions.');
  };

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in-up">
      
      {/* Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-6">
          <div className="flex items-center space-x-4 pb-4 border-b border-slate-100">
            <div className="w-16 h-16 rounded-full bg-brand-500 text-white font-black text-2xl flex items-center justify-center border-4 border-brand-100 shadow-sm">
              {profileName.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h4 className="font-bold text-base font-display text-brand-900">{profileName}</h4>
              <p className="text-xs text-slate-400 mt-1">{profileDept}</p>
              <button className="text-[10px] text-brand-600 font-bold hover:underline mt-2 flex items-center space-x-1 cursor-pointer">
                Change Profile Photo
              </button>
            </div>
          </div>

          <form onSubmit={handleProfileSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white transition-all text-slate-800 font-medium"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1.5">
                  Student ID (Read-only)
                </label>
                <input
                  type="text"
                  disabled
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-slate-100 text-slate-400 font-bold cursor-not-allowed select-none"
                  value={user?.id}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1.5">
                Institutional Email (Read-only)
              </label>
              <input
                type="email"
                disabled
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-slate-100 text-slate-400 font-bold cursor-not-allowed select-none"
                value={user?.email}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1.5">
                  Department
                </label>
                <select
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white transition-all text-slate-800 font-medium cursor-pointer"
                  value={profileDept}
                  onChange={(e) => setProfileDept(e.target.value)}
                >
                  <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                  <option value="Electrical & Electronic Engineering">Electrical & Electronic Engineering</option>
                  <option value="Business Administration">Business Administration</option>
                  <option value="Pharmacy">Pharmacy</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1.5">
                  Current Semester (Read-only)
                </label>
                <input
                  type="text"
                  disabled
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-slate-100 text-slate-400 font-bold cursor-not-allowed select-none"
                  value="Semester 8 (Summer 2026)"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="bg-brand-900 hover:bg-brand-800 text-white font-bold py-2.5 px-6 rounded-xl text-xs shadow-md transition-all cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>

        {/* Security and Password Card */}
        <div className="space-y-6">
          
          {/* Security details form */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-5">
            <h4 className="font-bold font-display text-brand-900 text-xs uppercase tracking-wider pb-2 border-b border-slate-100 flex items-center space-x-2">
              <Shield className="h-4.5 w-4.5 text-brand-600" />
              <span>Password Security</span>
            </h4>

            <form onSubmit={handlePasswordUpdate} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white text-slate-800"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white text-slate-800"
                  value={newPassword}
                  onChange={(e) => evaluatePasswordStrength(e.target.value)}
                  required
                />
                
                {/* Strength meter bar */}
                {newPassword && (
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between items-center text-[9px] font-bold text-slate-400">
                      <span>Strength</span>
                      <span className={`font-extrabold ${passwordStrength.score >= 4 ? 'text-emerald-500' : passwordStrength.score >= 2 ? 'text-amber-500' : 'text-red-500'}`}>
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <div 
                          key={step} 
                          className={`h-full flex-1 transition-all duration-300
                            ${step <= passwordStrength.score ? passwordStrength.color : 'bg-slate-200/50'}`}
                        ></div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-bold text-brand-800 tracking-wider uppercase mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-slate-50 focus:bg-white text-slate-800"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold py-2 rounded-xl text-xs transition-all cursor-pointer shadow-sm mt-2"
              >
                Update Password
              </button>
            </form>
          </div>

          {/* Active Sessions Panel */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
            <h4 className="font-bold font-display text-brand-900 text-xs uppercase tracking-wider pb-2 border-b border-slate-100 flex items-center space-x-2">
              <Laptop className="h-4.5 w-4.5 text-brand-600" />
              <span>Active Sessions</span>
            </h4>

            <div className="space-y-4 text-xs font-semibold text-slate-600">
              <div className="p-3 bg-slate-50/50 border border-slate-150 rounded-xl flex items-start space-x-3.5">
                <Laptop className="h-4.5 w-4.5 text-brand-500 mt-0.5" />
                <div>
                  <p className="text-slate-800 font-bold">Windows 11 • Google Chrome</p>
                  <p className="text-[9px] text-slate-400 mt-1">Last active: Today, 11:30 AM</p>
                  <span className="inline-block mt-2 text-[8px] font-extrabold uppercase bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded-full">
                    Current Session
                  </span>
                </div>
              </div>

              <button
                onClick={handleSignOutSessions}
                className="w-full border border-red-200 bg-white hover:bg-red-50 text-red-600 font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer"
              >
                Sign Out All Other Devices
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
