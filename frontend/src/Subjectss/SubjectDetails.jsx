import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { ArrowLeft, Plus, Clock, Calendar, CheckCircle, Circle, Trash2 } from 'lucide-react';
import AddTopic from './Addtopic'

const API_BASE_URL = "http://localhost:3004/api/v1";

const SubjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [subject, setSubject] = useState(null);
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isTopicModalOpen, setIsTopicModalOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [subjectRes, topicsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/subject/subject/${id}`, { withCredentials: true }),
        axios.get(`${API_BASE_URL}/topic/topics/${id}`, { withCredentials: true })
      ]);

      if (subjectRes.data.success) setSubject(subjectRes.data.subject);
      if (topicsRes.data.success) setTopics(topicsRes.data.topics);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load details");
      navigate('/subjects');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTopic = async (topicId) => {
    if (!window.confirm("Delete this topic?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/topic/topic/${topicId}`, { withCredentials: true });
      setTopics(prev => prev.filter(t => t._id !== topicId));
      toast.success("Topic deleted");
    } catch (err) {
      toast.error("Failed to delete topic");
    }
  };

  const toggleTopicStatus = async (topic) => {
    try {
      const updatedStatus = !topic.isCompleted;
      // Optimistic update
      setTopics(prev => prev.map(t => t._id === topic._id ? { ...t, isCompleted: updatedStatus } : t));
      
      await axios.put(
        `${API_BASE_URL}/topic/topic/${topic._id}`, 
        { isCompleted: updatedStatus },
        { withCredentials: true }
      );
    } catch (err) {
      toast.error("Failed to update status");
      fetchData(); // Revert on error
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading...</div>;
  if (!subject) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans text-gray-800">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <button 
            onClick={() => navigate('/subjects')} 
            className="flex items-center text-gray-500 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Subjects
          </button>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{subject.name}</h1>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> 
                  {new Date(subject.startDate).toLocaleDateString()} - {new Date(subject.endDate).toLocaleDateString()}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium bg-${subject.color}-100 text-${subject.color}-600 capitalize`}>
                  {subject.color}
                </span>
              </div>
            </div>
            
            <button 
              onClick={() => setIsTopicModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium"
            >
              <Plus className="w-4 h-4" /> Add Topic
            </button>
          </div>
        </div>

        {/* Topics List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {topics.length === 0 ? (
            <div className="p-12 text-center text-gray-400">
              <p>No topics added yet. Add your first topic to get started!</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {topics.map((topic) => (
                <div key={topic._id} className="p-4 hover:bg-gray-50 transition-colors flex items-start gap-4 group">
                  <button 
                    onClick={() => toggleTopicStatus(topic)}
                    className={`mt-1 flex-shrink-0 transition-colors ${topic.isCompleted ? 'text-emerald-500' : 'text-gray-300 hover:text-blue-500'}`}
                  >
                    {topic.isCompleted ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                  </button>
                  
                  <div className="flex-1">
                    <h3 className={`font-medium text-lg ${topic.isCompleted ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                      {topic.title}
                    </h3>
                    
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                        <Clock className="w-3 h-3" /> {topic.estimatedHours}h
                      </span>
                      <span className={`px-2 py-1 rounded border ${
                        topic.difficulty === 'Hard' ? 'border-red-200 text-red-600 bg-red-50' : 
                        topic.difficulty === 'Medium' ? 'border-yellow-200 text-yellow-600 bg-yellow-50' : 
                        'border-emerald-200 text-emerald-600 bg-emerald-50'
                      }`}>
                        {topic.difficulty}
                      </span>
                      <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded border border-blue-100">
                        {topic.practiceType}
                      </span>
                      {topic.dueDate && (
                        <span className="text-gray-400">
                          Due: {new Date(topic.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <button 
                    onClick={() => handleDeleteTopic(topic._id)}
                    className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <AddTopic 
        isOpen={isTopicModalOpen}
        onClose={() => setIsTopicModalOpen(false)}
        onSaved={() => {
          setIsTopicModalOpen(false);
          fetchData();
        }}
        subjects={[subject]} 
        preSelectedSubjectId={subject._id}
      />
    </div>
  );
};

export default SubjectDetails;