import React, { useState, useEffect } from 'react';
import { MoreHorizontal, Calendar, Edit2, Trash2, PlusCircle, Book } from 'lucide-react';

const COLORS = {
  blue: 'bg-blue-500',
  green: 'bg-emerald-500',
  red: 'bg-red-500',
  yellow: 'bg-yellow-500',
  purple: 'bg-purple-500',
  pink: 'bg-pink-500',
  indigo: 'bg-indigo-500',
  orange: 'bg-orange-500',
};

const SubjectCard = ({ subject, onEdit, onDelete, onAddTopic }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [examWarning, setExamWarning] = useState(null);

  // Helper: Close menu when clicking outside
  useEffect(() => {
    const closeMenu = () => setShowMenu(false);
    if(showMenu) document.addEventListener('click', closeMenu);
    return () => document.removeEventListener('click', closeMenu);
  }, [showMenu]);

  // Exam Date Logic
  useEffect(() => {
    const checkDate = (dateStr, type) => {
      if (!dateStr) return null;
      const examDate = new Date(dateStr);
      const today = new Date();
      // Reset time to compare days only
      examDate.setHours(0,0,0,0);
      today.setHours(0,0,0,0);

      const diffTime = examDate - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays >= 0 && diffDays <= 14) {
        return { type, days: diffDays };
      }
      return null;
    };

    // Prioritize Major over Minor if both match
    const warning = checkDate(subject.majorExamDate, 'Major') || checkDate(subject.minorExamDate, 'Minor');
    setExamWarning(warning);
  }, [subject]);

  const colorClass = COLORS[subject.color] || COLORS.blue;

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative group">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg ${colorClass} bg-opacity-10 flex items-center justify-center`}>
            <div className={`w-3 h-3 rounded-full ${colorClass}`}></div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 line-clamp-1" title={subject.name}>
              {subject.name}
            </h3>
            <p className="text-xs text-gray-500">{subject.topicsCount} Topics</p>
          </div>
        </div>
        
        {/* Menu */}
        <div className="relative" onClick={e => e.stopPropagation()}>
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 top-8 w-40 bg-white rounded-lg shadow-xl border border-gray-100 z-10 py-1 overflow-hidden">
              <button 
                onClick={() => onEdit(subject)}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
              >
                <Edit2 className="w-4 h-4" /> Edit
              </button>
              <button 
                onClick={() => onAddTopic(subject)}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" /> Add Topic
              </button>
              <button 
                onClick={() => onDelete(subject)}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-gray-500">Progress</span>
          <span className="font-medium text-gray-700">{subject.progress}%</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-emerald-500 transition-all duration-500 ease-out"
            style={{ width: `${subject.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Footer / Exam Info */}
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2 text-xs text-gray-400">
           {/* Logic to show nearest exam icon/date if available, simplified here */}
           {(subject.minorExamDate || subject.majorExamDate) && (
             <>
               <Calendar className="w-3.5 h-3.5" />
               <span>
                 {subject.majorExamDate ? new Date(subject.majorExamDate).toLocaleDateString(undefined, {month:'short', day:'numeric'}) : ''}
               </span>
             </>
           )}
        </div>

        {/* Exam Warning Pill */}
        {examWarning && (
          <div className={`text-xs px-2 py-1 rounded-full font-medium border
            ${examWarning.type === 'Major' 
              ? 'bg-red-50 text-red-600 border-red-100' 
              : 'bg-orange-50 text-orange-600 border-orange-100'}`
          }>
            {examWarning.type} exam in {examWarning.days}d
          </div>
        )}
      </div>
    </div>
  );
};

export default SubjectCard;