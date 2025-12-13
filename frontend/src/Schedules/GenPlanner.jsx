import React, { useState, useEffect } from "react";
import axios from "axios";
import { X, Calendar, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../AuthContext";

const GenPlanner = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  
  const [days, setDays] = useState(7);
  const [dailyHours, setDailyHours] = useState(3);
  const [isGenerating, setIsGenerating] = useState(false);
  const [subjects, setSubjects] = useState([]);

  const [distribution, setDistribution] = useState({
    study: 50,
    practice: 20,
    revision: 30
  });

  useEffect(() => {
    const fetchSubjects = async () => {
      if (isOpen && user) {
        try {
          const res = await axios.get("http://localhost:3004/api/v1/subject/subjects", {
            withCredentials: true
          });
          if (res.data.success) {
            setSubjects(res.data.subjects);
          }
        } catch (error) {
          console.error("Error fetching subjects:", error);
        }
      }
    };
    fetchSubjects();
  }, [isOpen, user]);

  const getActiveTopics = () => {
    const topics = [];
    if (!subjects) return topics;

    subjects.forEach(sub => {
      // Ensure we access the nested topics array correctly
      if (sub.topics && Array.isArray(sub.topics)) {
        sub.topics.forEach(topic => {
          // Calculate stats
          const estimated = parseFloat(topic.estimatedHours) || 0;
          const completed = parseFloat(topic.hoursCompleted) || 0;
          const remaining = Math.max(0, estimated - completed);

          if (remaining > 0.1) {
            topics.push({
              id: topic._id, // Real ID
              subject: sub.name, // Subject Name
              title: topic.title,
              estimatedHours: estimated,
              hoursCompleted: completed,
              dueDate: topic.dueDate || null,
              confidenceLevel: topic.confidenceLevel || 3,
              difficulty: topic.difficulty || "Medium",
              practiceType: topic.practiceType || "Theory",
              problemsToSolve: topic.problemsToSolve || 0,
              tags: topic.tags || []
            });
          }
        });
      }
    });
    return topics;
  };

  const handleDistributionChange = (type, value) => {
    const newVal = parseInt(value);
    setDistribution(prev => ({ ...prev, [type]: newVal }));
  };

  const totalPercentage = distribution.study + distribution.practice + distribution.revision;
  const isValid = totalPercentage === 100;

  const handleGenerate = async () => {
    if (!isValid) {
      toast.error(`Total percentage must be 100%.`);
      return;
    }

    const realTopics = getActiveTopics();
    
    // DEBUG LOG: Check this in Chrome Console to see if System Design is here
    console.log("Topics sent to Scheduler:", realTopics);

    if (realTopics.length === 0) {
      toast.warn("No active topics found! Add topics to your subjects first.");
      return;
    }

    setIsGenerating(true);

    const payload = {
      userId: user?._id,
      generatedForRange: `${days}_days`,
      totalDays: days,
      dailyStudyHours: dailyHours,
      studyMode: "balanced",
      constraints: {
        maxHoursPerDay: 12,
        theoryRatio: distribution.study / 100,
        practiceRatio: distribution.practice / 100,
        revisionRatio: distribution.revision / 100,
        prioritizeDueSoon: true
      },
      topics: realTopics
    };

    try {
      const res = await axios.post("http://localhost:3004/api/v1/scheduler/generate", payload, {
        withCredentials: true
      });

      if (res.data.success) {
        toast.success("Study plan generated successfully!");
        onClose();
        window.location.reload(); 
      }
    } catch (error) {
      console.error("Generation Error:", error);
      toast.error("Failed to generate plan. Check backend console.");
    } finally {
      setIsGenerating(false);
    }
  };

  const getHours = (pct) => ((dailyHours * pct) / 100).toFixed(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <div className="flex items-center gap-2 text-blue-600">
            <div className="p-2 bg-blue-50 rounded-lg"><Calendar className="w-5 h-5" /></div>
            <h2 className="text-xl font-bold text-gray-900">Generate Study Plan</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-8">
          
          <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg text-sm text-blue-800">
             Found <strong>{getActiveTopics().length} active topics</strong> from your database.
          </div>

          {/* Time Range */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Time Range</label>
            <div className="p-4 border-2 border-blue-100 bg-blue-50/50 rounded-xl flex items-center justify-between mb-4">
               <div>
                 <p className="text-sm text-gray-500 font-medium">Planning for</p>
                 <p className="text-lg font-bold text-gray-900">Next {days} Days</p>
               </div>
               <span className="text-xs font-medium bg-blue-200 text-blue-800 px-2 py-1 rounded">{(days * dailyHours).toFixed(1)} Total Hrs</span>
            </div>
            <input type="range" min="1" max="30" value={days} onChange={(e) => setDays(parseInt(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg accent-blue-600 cursor-pointer" />
          </div>

          {/* Daily Hours */}
          <div>
            <div className="flex items-center justify-between mb-2">
               <label className="block text-sm font-semibold text-gray-900">Daily Availability</label>
               <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">{dailyHours} hours / day</span>
            </div>
            <input type="range" min="1" max="12" step="0.5" value={dailyHours} onChange={(e) => setDailyHours(parseFloat(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg accent-blue-600 cursor-pointer" />
          </div>

          {/* Distribution Strategy */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="block text-sm font-semibold text-gray-900">Distribution Strategy</label>
              <div className={`text-xs font-bold px-2 py-1 rounded ${isValid ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                Total: {totalPercentage}%
              </div>
            </div>

            <div className="space-y-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">📚 Theory & Learning</span>
                  <span className="text-gray-500">{getHours(distribution.study)} hrs ({distribution.study}%)</span>
                </div>
                <input type="range" min="0" max="100" step="5" value={distribution.study} onChange={(e) => handleDistributionChange('study', e.target.value)} className="w-full h-1.5 bg-gray-200 rounded-lg accent-indigo-500 cursor-pointer" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">🧩 Problem Solving</span>
                  <span className="text-gray-500">{getHours(distribution.practice)} hrs ({distribution.practice}%)</span>
                </div>
                <input type="range" min="0" max="100" step="5" value={distribution.practice} onChange={(e) => handleDistributionChange('practice', e.target.value)} className="w-full h-1.5 bg-gray-200 rounded-lg accent-orange-500 cursor-pointer" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">🔄 Revision</span>
                  <span className="text-gray-500">{getHours(distribution.revision)} hrs ({distribution.revision}%)</span>
                </div>
                <input type="range" min="0" max="100" step="5" value={distribution.revision} onChange={(e) => handleDistributionChange('revision', e.target.value)} className="w-full h-1.5 bg-gray-200 rounded-lg accent-emerald-500 cursor-pointer" />
              </div>
            </div>
          </div>

        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 font-medium transition-colors">Cancel</button>
          <button onClick={handleGenerate} disabled={!isValid || isGenerating} className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2 disabled:opacity-50">
            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
            Generate Plan
          </button>
        </div>

      </div>
    </div>
  );
};

export default GenPlanner;