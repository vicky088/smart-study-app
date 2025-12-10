import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { createSubject, updateSubject } from './mockApiSubjects.js'

const COLORS = [
  { label: 'Blue', value: 'blue', bg: 'bg-blue-500' },
  { label: 'Green', value: 'green', bg: 'bg-emerald-500' },
  { label: 'Red', value: 'red', bg: 'bg-red-500' },
  { label: 'Yellow', value: 'yellow', bg: 'bg-yellow-500' },
  { label: 'Purple', value: 'purple', bg: 'bg-purple-500' },
  { label: 'Pink', value: 'pink', bg: 'bg-pink-500' },
  { label: 'Indigo', value: 'indigo', bg: 'bg-indigo-500' },
  { label: 'Orange', value: 'orange', bg: 'bg-orange-500' },
];

const AddSubject = ({ isOpen, onClose, onSaved, initialData, semesterId }) => {
  const [formData, setFormData] = useState({
    name: '',
    color: 'blue',
    minorExamDate: '',
    majorExamDate: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        color: initialData.color || 'blue',
        minorExamDate: initialData.minorExamDate || '',
        majorExamDate: initialData.majorExamDate || '',
      });
    } else {
      // Reset on new open
      setFormData({ name: '', color: 'blue', minorExamDate: '', majorExamDate: '' });
    }
    setError('');
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name.trim()) {
      setError('Subject name is required.');
      return;
    }
    if (formData.minorExamDate && formData.majorExamDate) {
      if (new Date(formData.minorExamDate) > new Date(formData.majorExamDate)) {
        setError('Minor exam cannot be after Major exam.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (initialData) {
        await updateSubject(initialData.id, formData);
      } else {
        await createSubject({ ...formData, semesterId });
      }
      onSaved();
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in">
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog" 
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            {initialData ? 'Edit Subject' : 'Add New Subject'}
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject Name</label>
            <input 
              type="text"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g. Data Structures"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Color Label</label>
            <div className="flex gap-3 flex-wrap">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setFormData({...formData, color: c.value})}
                  className={`w-8 h-8 rounded-full ${c.bg} transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                    ${formData.color === c.value ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''}`}
                  aria-label={`Select ${c.label}`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Minor Exam</label>
              <input 
                type="date"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.minorExamDate}
                onChange={e => setFormData({...formData, minorExamDate: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Major Exam</label>
              <input 
                type="date"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.majorExamDate}
                onChange={e => setFormData({...formData, majorExamDate: e.target.value})}
              />
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button 
            type="button" 
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 font-medium transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {initialData ? 'Update Subject' : 'Create Subject'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddSubject;