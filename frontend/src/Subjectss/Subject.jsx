import React, { useState, useEffect } from 'react';
import { Plus, LayoutGrid, BookOpen } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import SubjectCard from './SubjectCard.jsx';
import AddSubject from './AddSubject.jsx';
import AddTopic from './Addtopic.jsx';

const API_BASE_URL = "http://localhost:3004/api/v1";

const Subject = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [isTopicModalOpen, setIsTopicModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [selectedSubjectIdForTopic, setSelectedSubjectIdForTopic] = useState(''); 
  const [undoData, setUndoData] = useState(null);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/subject/subjects`,
        { withCredentials: true }
      );
      if (response.data.success) {
        setSubjects(response.data.subjects);
      }
    } catch (error) {
      console.error("Failed to load subjects", error);
      toast.error("Failed to load subjects");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSubject = () => {
    setEditingSubject(null);
    setIsSubjectModalOpen(true);
  };

  const handleEditSubject = (subject) => {
    setEditingSubject(subject);
    setIsSubjectModalOpen(true);
  };

  const handleCreateTopic = (preselectedSubjectId = '') => {
    setSelectedSubjectIdForTopic(preselectedSubjectId);
    setIsTopicModalOpen(true);
  };

  const handleSubjectSaved = () => {
    setIsSubjectModalOpen(false);
    fetchSubjects();
  };

  const handleTopicSaved = () => {
    setIsTopicModalOpen(false);
    fetchSubjects();
  };

  const handleDeleteSubject = async (subject) => {
    const originalSubjects = [...subjects];
    setSubjects(prev => prev.filter(s => s._id !== subject._id));
    
    try {
        await axios.delete(
            `${API_BASE_URL}/subject/subject/${subject._id}`,
            { withCredentials: true }
        );
        toast.success("Subject deleted");
        setUndoData({ subject, originalSubjects });
        setTimeout(() => setUndoData(null), 5000);
    } catch (err) {
        setSubjects(originalSubjects);
        toast.error("Failed to delete subject");
    }
  };

  const handleUndo = async () => {
    if (undoData) {
      const { subject } = undoData;
      try {
        await axios.post(
            `${API_BASE_URL}/subject/subject/new`,
            { ...subject }, 
            { withCredentials: true }
        );
        toast.success("Undo successful");
        setUndoData(null);
        fetchSubjects();
      } catch (err) {
        toast.error("Failed to undo");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans text-gray-800">
      
      <div className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            Subjects
          </h1>
          <p className="text-gray-500 mt-1">
            {subjects.length} subjects found
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => handleCreateTopic()}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-emerald-600 transition-colors shadow-sm font-medium"
          >
            <Plus className="w-4 h-4" /> Add Topic
          </button>
          <button 
            onClick={handleCreateSubject}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md font-medium"
          >
            <Plus className="w-4 h-4" /> Add Subject
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {loading ? (
          <div className="flex justify-center py-20 text-gray-400">Loading subjects...</div>
        ) : subjects.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <LayoutGrid className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-600">No subjects yet</h3>
            <p className="text-gray-400 text-sm">Add your first subject to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map(subject => (
              <SubjectCard 
                key={subject._id} 
                subject={subject}
                onEdit={handleEditSubject}
                onDelete={handleDeleteSubject}
                onAddTopic={() => handleCreateTopic(subject._id)}
              />
            ))}
          </div>
        )}
      </div>

      <AddSubject 
        isOpen={isSubjectModalOpen} 
        onClose={() => setIsSubjectModalOpen(false)}
        onSaved={handleSubjectSaved}
        initialData={editingSubject}
      />

      <AddTopic 
        isOpen={isTopicModalOpen}
        onClose={() => setIsTopicModalOpen(false)}
        onSaved={handleTopicSaved}
        subjects={subjects}
        preSelectedSubjectId={selectedSubjectIdForTopic}
      />

      {undoData && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-2xl flex items-center gap-4 z-50 animate-in fade-in slide-in-from-bottom-4">
          <span className="text-sm">Subject deleted.</span>
          <button 
            onClick={handleUndo}
            className="text-blue-400 font-bold text-sm hover:underline"
          >
            Undo
          </button>
        </div>
      )}

    </div>
  );
};

export default Subject;