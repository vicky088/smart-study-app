import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = "http://localhost:3004/api/v1";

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

const AddSubject = ({ isOpen, onClose, onSaved, initialData }) => {
  const [formData, setFormData] = useState({
    name: '',
    color: 'blue',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        color: initialData.color || 'blue',
        startDate: initialData.startDate ? initialData.startDate.split('T')[0] : new Date().toISOString().split('T')[0],
        endDate: initialData.endDate ? initialData.endDate.split('T')[0] : '',
      });
    } else {
      setFormData({
        name: '',
        color: 'blue',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
      });
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error('Subject name is required.');
      return;
    }
    if (!formData.endDate) {
      toast.error('End date is required.');
      return;
    }
    if (new Date(formData.startDate) > new Date(formData.endDate)) {
      toast.error('Start date cannot be after End date.');
      return;
    }

    setIsSubmitting(true);
    try {
      if (initialData) {
        await axios.put(
          `${API_BASE_URL}/subject/subject/${initialData._id}`,
          formData,
          { withCredentials: true }
        );
        toast.success('Subject updated successfully');
      } else {
        await axios.post(
          `${API_BASE_URL}/subject/subject/new`,
          formData,
          { withCredentials: true }
        );
        toast.success('Subject created successfully');
      }
      onSaved();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Something went wrong');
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
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            {initialData ? 'Edit Subject' : 'Add New Subject'}
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input 
                type="date"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.startDate}
                onChange={e => setFormData({...formData, startDate: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input 
                type="date"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.endDate}
                onChange={e => setFormData({...formData, endDate: e.target.value})}
              />
            </div>
          </div>
        </form>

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