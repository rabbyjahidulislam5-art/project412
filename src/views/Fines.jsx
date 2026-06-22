import React, { useState } from 'react';
import { AlertTriangle, Book, Calendar, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Fines({
  activeFinesCount,
  onOpenPayFine,
  onShowToast
}) {
  const [activeTab, setActiveTab] = useState('active'); // 'active' | 'history'

  // Borrowed books state for "Extend 2 Days" logic
  const [borrowedBooks, setBorrowedBooks] = useState([
    {
      id: 'book-1',
      title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
      author: 'Erich Gamma, Richard Helm',
      borrowedDate: 'Jun 10, 2026',
      dueDate: new Date('2026-06-25'),
      extensionsCount: 0
    },
    {
      id: 'book-2',
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      borrowedDate: 'Jun 15, 2026',
      dueDate: new Date('2026-06-30'),
      extensionsCount: 1
    }
  ]);

  const handleExtendBook = (bookId) => {
    setBorrowedBooks(prevBooks => 
      prevBooks.map(book => {
        if (book.id === bookId) {
          if (book.extensionsCount >= 2) {
            onShowToast('warning', 'Maximum extensions reached for this book (max 2 extensions).');
            return book;
          }
          const newDueDate = new Date(book.dueDate);
          newDueDate.setDate(newDueDate.getDate() + 2);
          onShowToast('success', `Book "${book.title.slice(0, 25)}..." extended by 2 days.`);
          return {
            ...book,
            dueDate: newDueDate,
            extensionsCount: book.extensionsCount + 1
          };
        }
        return book;
      })
    );
  };

  const formatDate = (dateObj) => {
    return dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in-up">
      
      {/* Locked Alert Panel */}
      {activeFinesCount > 0 && (
        <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3.5">
            <div className="p-2 bg-amber-500 rounded-xl text-white">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold text-amber-800 text-sm">Advising Access Locked</h4>
              <p className="text-xs text-amber-700 mt-1 leading-normal">
                Your course advising access is currently locked due to pending library fines. Pay outstanding fines to unlock advising instantly.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenPayFine}
            className="w-full md:w-auto bg-amber-500 hover:bg-amber-600 text-white font-bold py-2.5 px-5 rounded-xl text-xs shadow-md transition-all cursor-pointer whitespace-nowrap"
          >
            Pay All Fines
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-slate-200 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('active')}
          className={`pb-3 px-4 transition-colors cursor-pointer border-b-2
            ${activeTab === 'active' 
              ? 'border-brand-600 text-brand-900 font-bold' 
              : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          Active Fines ({activeFinesCount > 0 ? 1 : 0})
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`pb-3 px-4 transition-colors cursor-pointer border-b-2
            ${activeTab === 'history' 
              ? 'border-brand-600 text-brand-900 font-bold' 
              : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          Paid History ({activeFinesCount > 0 ? 0 : 1})
        </button>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Hand: Fines List */}
        <div className="lg:col-span-2 space-y-6">
          {activeTab === 'active' ? (
            activeFinesCount > 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-orange-500"></div>
                
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-[10px]">
                      <span className="font-bold text-slate-400 bg-slate-100 border border-slate-200/50 px-2.5 py-0.5 rounded-full uppercase">
                        FN-2026-001
                      </span>
                      <span className="font-bold text-amber-600 bg-amber-50 border border-amber-100 px-2.5 py-0.5 rounded-full uppercase">
                        Pending Clearance
                      </span>
                    </div>
                    
                    <h4 className="text-base font-bold font-display text-brand-900">Library Fine (Overdue Book)</h4>
                    
                    <div className="space-y-1 text-xs text-slate-500 font-medium pt-1">
                      <p>Book: <span className="font-bold text-slate-800">Clean Code: A Handbook of Agile Software Craftsmanship</span></p>
                      <p>Status: <span className="text-red-500 font-semibold">15 days late</span></p>
                      <p>Issued By: Library Circulation Desk</p>
                    </div>
                  </div>

                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 border-t sm:border-t-0 pt-4 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Amount Due</p>
                      <p className="text-xl font-bold font-display text-red-600">৳150</p>
                    </div>
                    <button
                      onClick={onOpenPayFine}
                      className="bg-brand-900 hover:bg-brand-800 text-white font-bold py-2.5 px-4.5 rounded-xl text-xs shadow-md transition-all cursor-pointer"
                    >
                      Pay ৳150 Now
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-12 text-center flex flex-col items-center justify-center space-y-3.5 select-none">
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-center text-emerald-500">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-slate-800">All Fines Settled</h4>
                <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                  You have no outstanding library, late registration, or disciplinary fines. Your account is in good standing.
                </p>
              </div>
            )
          ) : (
            // Fine Paid History Tab
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
              <h4 className="font-bold font-display text-brand-900 text-xs uppercase tracking-wider mb-4 pb-2 border-b border-slate-100">
                Setted Fines Log
              </h4>
              <div className="overflow-x-auto text-xs">
                {activeFinesCount > 0 ? (
                  <p className="text-slate-400 text-center py-6">No paid fines in current logs.</p>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        <th className="py-2.5">Date Paid</th>
                        <th className="py-2.5">Reference ID</th>
                        <th className="py-2.5">Fine Description</th>
                        <th className="py-2.5 text-right">Amount</th>
                        <th className="py-2.5 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-100 font-medium text-slate-600">
                        <td className="py-3">Today</td>
                        <td className="py-3 font-semibold text-slate-800">FN-2026-001</td>
                        <td className="py-3">Library Fine: Clean Code Overdue</td>
                        <td className="py-3 text-right font-bold text-emerald-600">৳150</td>
                        <td className="py-3 text-center">
                          <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                            Settled
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* Borrowed Library Books Manager */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-5">
            <div>
              <h4 className="font-bold font-display text-brand-900 text-sm">Borrowed Books & Renewals</h4>
              <p className="text-xs text-slate-400 mt-1">Extend borrowed items before their due date to avoid overdue fines.</p>
            </div>

            <div className="space-y-4">
              {borrowedBooks.map(book => (
                <div key={book.id} className="p-4 rounded-xl border border-slate-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start space-x-3.5">
                    <div className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-500">
                      <Book className="h-5 w-5" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-brand-900 leading-tight">{book.title}</h5>
                      <p className="text-[10px] text-slate-400 mt-1">Author: {book.author}</p>
                      
                      <div className="flex items-center space-x-4 mt-2.5 text-[10px] text-slate-500 font-semibold">
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3 text-slate-400" />
                          <span>Due: {formatDate(book.dueDate)}</span>
                        </span>
                        <span>•</span>
                        <span>Extensions: {book.extensionsCount}/2</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleExtendBook(book.id)}
                    disabled={book.extensionsCount >= 2}
                    className={`py-1.5 px-4.5 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center space-x-1.5 cursor-pointer border
                      ${book.extensionsCount >= 2 
                        ? 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed shadow-none' 
                        : 'bg-white hover:bg-slate-50 text-brand-600 hover:text-brand-900 border-brand-200 hover:border-brand-500'}`}
                  >
                    <span>Extend 2 Days</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Hand: Fines Summary */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between h-fit">
          <div className="space-y-5">
            <h4 className="font-bold font-display text-brand-900 text-xs uppercase tracking-wider pb-2.5 border-b border-slate-100">
              Clearance Summary
            </h4>

            <div className="space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Library Fines ({activeFinesCount > 0 ? 1 : 0})</span>
                <span className={`font-bold ${activeFinesCount > 0 ? 'text-red-500' : 'text-slate-700'}`}>
                  ৳{activeFinesCount > 0 ? '150' : '0'}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Late Registration</span>
                <span className="font-bold text-slate-700">৳0</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Disciplinary Charges</span>
                <span className="font-bold text-slate-700">৳0</span>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100 flex justify-between items-center text-xs mt-6">
            <span className="font-bold text-brand-900">Total Dues</span>
            <span className={`font-black text-sm ${activeFinesCount > 0 ? 'text-red-600' : 'text-slate-900'}`}>
              ৳{activeFinesCount > 0 ? '150' : '0'}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
