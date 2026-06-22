import React, { useState } from 'react';
import { Search, SlidersHorizontal, Lock, CheckCircle, GraduationCap, X, AlertTriangle } from 'lucide-react';

export default function Advising({
  isAdvisingLocked,
  advisingSubmitted,
  selectedCourses,
  setSelectedCourses,
  onSubmitRegistration,
  onShowToast
}) {
  const [searchTerm, setSearchTerm] = useState('');

  // Full Course Catalog
  const courseCatalog = [
    {
      code: 'CSE321',
      title: 'Algorithms',
      description: 'Design and analysis of core algorithms, complexity classes, and graph heuristics.',
      credits: 3,
      time: 'Mon/Wed 10:00 AM - 11:30 AM',
      faculty: 'Dr. Alan Turing'
    },
    {
      code: 'MAT203',
      title: 'Calculus III',
      description: 'Multivariable calculus, vector fields, line integrals, and theorems of Green and Stokes.',
      credits: 3,
      time: 'Tue/Thu 1:00 PM - 2:30 PM',
      faculty: 'Prof. Ada Lovelace'
    },
    {
      code: 'PHY102',
      title: 'General Physics II',
      description: 'Electricity, magnetism, optics, and introduction to modern quantum theory.',
      credits: 4,
      time: 'Mon/Wed 2:00 PM - 4:00 PM',
      faculty: 'Dr. Richard Feynman'
    },
    {
      code: 'CSE220',
      title: 'Data Structures',
      description: 'Linear and non-linear data structures, trees, heaps, hashes, and sorting techniques.',
      credits: 3,
      time: 'Mon/Wed 11:30 AM - 1:00 PM',
      faculty: 'Dr. Grace Hopper'
    },
    {
      code: 'MAT120',
      title: 'Linear Algebra',
      description: 'Vector spaces, linear transformations, matrices, determinants, and eigenvalues.',
      credits: 3,
      time: 'Tue/Thu 10:00 AM - 11:30 AM',
      faculty: 'Dr. Carl Gauss'
    },
    {
      code: 'CSE330',
      title: 'Database Systems',
      description: 'Relational model, SQL schemas, normal forms, transaction indexing, and recovery.',
      credits: 3,
      time: 'Tue/Thu 2:30 PM - 4:00 PM',
      faculty: 'Dr. Edgar Codd'
    }
  ];

  const handleSelectCourse = (course) => {
    // Check if already selected
    if (selectedCourses.some((c) => c.code === course.code)) {
      onShowToast('warning', `Course ${course.code} is already in your registration cart.`);
      return;
    }
    
    // Check credit limit (max 18 credits)
    const currentCredits = selectedCourses.reduce((sum, c) => sum + c.credits, 0);
    if (currentCredits + course.credits > 18) {
      onShowToast('error', 'Credit limit exceeded! Maximum allowed is 18 credits.');
      return;
    }

    setSelectedCourses([...selectedCourses, course]);
    onShowToast('success', `${course.code} added to registration progress.`);
  };

  const handleRemoveCourse = (code) => {
    setSelectedCourses(selectedCourses.filter((c) => c.code !== code));
    onShowToast('info', `Course ${code} removed.`);
  };

  // Filter catalog by search term
  const filteredCatalog = courseCatalog.filter(
    (c) =>
      c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.faculty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalCredits = selectedCourses.reduce((sum, c) => sum + c.credits, 0);

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in-up">
      
      {/* Locked Overlay Screen */}
      {isAdvisingLocked ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-premium p-12 text-center flex flex-col items-center justify-center space-y-5 min-h-[450px]">
          <div className="w-16 h-16 bg-amber-50 rounded-2xl border border-amber-100 flex items-center justify-center text-amber-500 animate-pulse">
            <Lock className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold font-display text-brand-900">Advising Locked</h3>
          <p className="text-slate-500 text-xs max-w-md leading-relaxed">
            Your course advising panel is currently locked due to outstanding dues or fines (৳150 overdue library fine). 
            Please pay your library dues in the <span className="font-semibold text-brand-600">Fines</span> section to release this hold instantly.
          </p>
        </div>
      ) : advisingSubmitted ? (
        // Submitted Success Screen
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-premium p-12 text-center flex flex-col items-center justify-center space-y-5 min-h-[450px]">
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-center text-emerald-500">
            <CheckCircle className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold font-display text-brand-900">Registration Complete!</h3>
          <p className="text-slate-500 text-xs max-w-md leading-relaxed">
            Your course registration for the Summer 2026 semester has been securely authorized and finalized.
          </p>
          <div className="w-full max-w-sm p-4.5 bg-slate-50 rounded-xl border border-slate-200/50 space-y-3 text-left">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Advised Courses ({totalCredits} Credits)</p>
            {selectedCourses.map((c) => (
              <div key={c.code} className="flex justify-between items-center text-xs text-slate-700">
                <span className="font-bold text-slate-800">{c.code} - {c.title}</span>
                <span className="text-slate-400 font-semibold">{c.credits} Cr</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Main Advising Application
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Side: Course Catalog */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Search and Filters Row */}
            <div className="flex flex-col sm:flex-row gap-3 bg-white p-4.5 rounded-2xl border border-slate-200/80 shadow-sm">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search courses by code, title, or professor..."
                  className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white text-slate-800 transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="flex items-center justify-center space-x-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold py-2 px-4 rounded-xl text-xs transition-all cursor-pointer shadow-sm">
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters</span>
              </button>
            </div>

            {/* Courses Catalog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredCatalog.map((course) => {
                const isSelected = selectedCourses.some((c) => c.code === course.code);
                return (
                  <div key={course.code} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-start">
                        <span className="font-extrabold text-xs text-brand-900 bg-brand-50 border border-brand-100/60 px-2.5 py-0.5 rounded-lg">
                          {course.code}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">{course.credits} Credits</span>
                      </div>
                      
                      <h4 className="font-bold font-display text-brand-900 text-sm leading-snug">{course.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-normal">{course.description}</p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100/80">
                      <div className="space-y-1 text-[10px] text-slate-400 font-medium">
                        <p>Schedule: <span className="text-slate-600 font-semibold">{course.time}</span></p>
                        <p>Faculty: <span className="text-slate-600 font-semibold">{course.faculty}</span></p>
                      </div>

                      <button
                        onClick={() => handleSelectCourse(course)}
                        disabled={isSelected}
                        className={`w-full font-bold py-2 rounded-xl text-xs transition-all cursor-pointer border
                          ${isSelected 
                            ? 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed shadow-none' 
                            : 'bg-brand-900 hover:bg-brand-800 text-white shadow-sm'}`}
                      >
                        {isSelected ? '✓ Selected' : 'Select Course'}
                      </button>
                    </div>
                  </div>
                );
              })}
              {filteredCatalog.length === 0 && (
                <div className="col-span-2 text-center py-12 bg-white rounded-2xl border border-slate-200/80 text-slate-400 font-semibold text-xs">
                  No courses match your search criteria.
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Registration Progress Sidebar */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between h-fit space-y-6">
            <div className="space-y-5">
              <div>
                <h4 className="font-bold font-display text-brand-900 text-sm">Registration Progress</h4>
                <p className="text-xs text-slate-400 mt-1">Select up to 18 credits to submit.</p>
              </div>

              {/* Progress bar */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                  <span>Credits Selected</span>
                  <span className="text-brand-600 font-black">{totalCredits} / 18</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${totalCredits > 15 ? 'bg-amber-500' : 'bg-brand-500'}`} 
                    style={{ width: `${(totalCredits / 18) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Selected Items List */}
              <div className="space-y-2.5 pt-4 border-t border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Selected Courses</p>
                {selectedCourses.map((c) => (
                  <div key={c.code} className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-800">{c.code}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{c.credits} Credits</p>
                    </div>
                    <button 
                      onClick={() => handleRemoveCourse(c.code)}
                      className="p-1 text-slate-400 hover:text-red-500 hover:bg-slate-200/60 rounded-lg cursor-pointer transition-colors"
                      title="Remove Course"
                    >
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>
                ))}
                {selectedCourses.length === 0 && (
                  <p className="text-xs text-slate-400 italic text-center py-6">
                    No courses added yet. Select from the catalog to begin.
                  </p>
                )}
              </div>
            </div>

            <button
              onClick={onSubmitRegistration}
              disabled={selectedCourses.length === 0}
              className={`w-full font-bold py-3 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center space-x-2 border
                ${selectedCourses.length === 0 
                  ? 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed shadow-none' 
                  : 'bg-brand-900 hover:bg-brand-800 text-white shadow-md'}`}
            >
              <GraduationCap className="h-4.5 w-4.5" />
              <span>Submit Registration</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
