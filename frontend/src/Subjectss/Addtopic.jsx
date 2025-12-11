import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = "http://localhost:3004/api/v1";

const AddTopic = ({ isOpen, onClose, onSaved, subjects, preSelectedSubjectId }) => {
  const [formData, setFormData] = useState({
    subjectId: '',
    title: '',
    estimatedHours: 4,
    dueDate: '',
    confidenceLevel: 3,
    difficulty: 'Medium',
    practiceType: 'Problem Solving',
    problemsToSolve: 20,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        subjectId: preSelectedSubjectId || (subjects.length > 0 ? subjects[0]._id : ''),
        title: '',
        estimatedHours: 4,
        dueDate: '',
        confidenceLevel: 3,
      }));
    }
  }, [isOpen, preSelectedSubjectId, subjects]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error('Topic title is required.');
      return;
    }
    if (!formData.subjectId) {
      toast.error('Please select a subject.');
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post(
        `${API_BASE_URL}/topic/topic/new`,
        formData,
        { withCredentials: true }
      );
      toast.success('Topic created successfully');
      onSaved();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to create topic');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in">
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog" 
        aria-modal="true"
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Add New Topic</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <select
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              value={formData.subjectId}
              onChange={e => setFormData({...formData, subjectId: e.target.value})}
              disabled={subjects.length === 0}
            >
              {subjects.map(s => (
                <option key={s._id} value={s._id}>{s.name}</option>
              ))}
              {subjects.length === 0 && <option value="">No subjects available</option>}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Topic Title</label>
            <input 
              type="text"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. Dynamic Programming Basics"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Est. Hours</label>
              <input 
                type="number"
                min="0"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.estimatedHours}
                onChange={e => setFormData({...formData, estimatedHours: Number(e.target.value)})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
              <input 
                type="date"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.dueDate}
                onChange={e => setFormData({...formData, dueDate: e.target.value})}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="block text-sm font-medium text-gray-700">Confidence Level</label>
              <span className="text-sm text-gray-500">{formData.confidenceLevel}/5</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="5"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              value={formData.confidenceLevel}
              onChange={e => setFormData({...formData, confidenceLevel: Number(e.target.value)})}
            />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
             <div className="flex gap-2 bg-gray-50 p-1 rounded-lg">
                {['Easy', 'Medium', 'Hard'].map(lvl => (
                   <button
                    key={lvl}
                    type="button"
                    onClick={() => setFormData({...formData, difficulty: lvl})}
                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all
                      ${formData.difficulty === lvl 
                        ? 'bg-white shadow-sm text-gray-900 border border-gray-200' 
                        : 'text-gray-500 hover:text-gray-700'}`}
                   >
                     {lvl}
                   </button>
                ))}
             </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Practice Type</label>
            <select
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              value={formData.practiceType}
              onChange={e => setFormData({...formData, practiceType: e.target.value})}
            >
              <option value="Problem Solving">Problem Solving</option>
              <option value="Reading">Reading / Theory</option>
              <option value="Project">Project</option>
              <option value="Revision">Revision</option>
              <option value="Theory">Theory</option>
            </select>
          </div>

          {formData.practiceType === 'Problem Solving' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Problems to Solve</label>
              <input 
                type="number"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.problemsToSolve}
                onChange={e => setFormData({...formData, problemsToSolve: Number(e.target.value)})}
              />
            </div>
          )}

        </form>

        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 font-medium">Cancel</button>
          <button 
            onClick={handleSubmit} 
            disabled={isSubmitting}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm flex items-center gap-2"
          >
             {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
             Add Topic
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddTopic;