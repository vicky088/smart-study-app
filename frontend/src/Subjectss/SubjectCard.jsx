import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MoreVertical, Calendar, Edit2, Trash2, PlusCircle, Folder } from 'lucide-react';

const THEMES = {
  blue: { border: 'border-blue-600', iconBg: 'bg-blue-50', iconColor: 'text-blue-600', bar: 'bg-blue-600' },
  green: { border: 'border-emerald-500', iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600', bar: 'bg-emerald-500' },
  red: { border: 'border-red-500', iconBg: 'bg-red-50', iconColor: 'text-red-500', bar: 'bg-red-500' },
  yellow: { border: 'border-yellow-500', iconBg: 'bg-yellow-50', iconColor: 'text-yellow-600', bar: 'bg-yellow-500' },
  purple: { border: 'border-purple-500', iconBg: 'bg-purple-50', iconColor: 'text-purple-500', bar: 'bg-purple-500' },
  pink: { border: 'border-pink-500', iconBg: 'bg-pink-50', iconColor: 'text-pink-500', bar: 'bg-pink-500' },
  indigo: { border: 'border-indigo-500', iconBg: 'bg-indigo-50', iconColor: 'text-indigo-500', bar: 'bg-indigo-500' },
  orange: { border: 'border-orange-500', iconBg: 'bg-orange-50', iconColor: 'text-orange-500', bar: 'bg-orange-500' },
};

const SubjectCard = ({ subject, onEdit, onDelete, onAddTopic }) => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const closeMenu = () => setShowMenu(false);
    if(showMenu) document.addEventListener('click', closeMenu);
    return () => document.removeEventListener('click', closeMenu);
  }, [showMenu]);

  const handleCardClick = (e) => {
    if (e.target.closest('.menu-trigger') || e.target.closest('.menu-content')) return;
    navigate(`/subject/${subject._id}`);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const theme = THEMES[subject.color] || THEMES.blue;

  return (
    <div 
      onClick={handleCardClick}
      className={`bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 relative group cursor-pointer border-t-[9px] ${theme.border}`}
    >
      <div className="p-5">
        <div className="flex justify-between items-start mb-6">
          <div className="flex gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${theme.iconBg} ${theme.iconColor}`}>
              <Folder className="w-6 h-6" />
            </div>
            
            <div className="overflow-hidden">
              <h3 className="font-bold text-gray-900 text-lg leading-tight truncate" title={subject.name}>
                {subject.name}
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">
                {subject.topicsCount || 0} topics
              </p>
            </div>
          </div>

          <div className="relative menu-trigger" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setShowMenu(!showMenu)}
              className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
            >
              <MoreVertical className="w-5 h-5" />
            </button>
            
            {showMenu && (
              <div className="menu-content absolute right-0 top-8 w-40 bg-white rounded-lg shadow-xl border border-gray-100 z-10 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                <button 
                  onClick={(e) => { e.stopPropagation(); onEdit(subject); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4 text-gray-400" /> Edit
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onAddTopic(subject); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <PlusCircle className="w-4 h-4 text-gray-400" /> Add Topic
                </button>
                <div className="h-px bg-gray-100 my-1"></div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDelete(subject); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mb-5">
          <div className="flex justify-between items-end mb-1.5">
            <span className="text-sm font-medium text-gray-500">Progress</span>
            <span className="text-sm font-bold text-gray-900">{subject.progress || 0}%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ease-out ${theme.bar}`}
              style={{ width: `${subject.progress || 0}%` }}
            ></div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-2 border-t border-transparent">
           <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-gray-400 text-xs uppercase font-semibold tracking-wide w-12">Start:</span>
              <span className="font-medium">{formatDate(subject.startDate)}</span>
           </div>
           <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-gray-400 text-xs uppercase font-semibold tracking-wide w-12">End:</span>
              <span className="font-medium">{formatDate(subject.endDate)}</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectCard;