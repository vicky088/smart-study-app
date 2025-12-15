import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, List, Plus, Check, Loader2, Code2, BookOpen } from "lucide-react";
import GenPlanner from './GenPlanner'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const API_BASE = "http://localhost:3004/api/v1/scheduler";

const normalizeDate = (d) => new Date(d).toISOString().split('T')[0];

const Schedule = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('list');
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPlan = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_BASE + "/", { withCredentials: true });
      if (res.data.success) {
        setPlan(res.data.plan);
      }
    } catch (error) {
      console.error("Failed to load schedule", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, []);

  const handleMarkDone = async (date, topicId) => {
    if (!plan) return;
    const targetDateStr = normalizeDate(date);

    const optimisticPlan = {
      ...plan,
      schedule: plan.schedule.map(day => {
        if (normalizeDate(day.date) !== targetDateStr) return day;
        return {
          ...day,
          tasks: day.tasks.map(t =>
            t.topicId === topicId ? { ...t, isCompleted: !t.isCompleted } : t
          )
        };
      })
    };
    setPlan(optimisticPlan);

    try {
      const resp = await axios.post(`${API_BASE}/mark-complete`, {
        planId: plan._id,
        date,
        topicId
      }, { withCredentials: true });

      if (resp?.data?.success) {
        if (resp.data.plan) {
          setPlan(resp.data.plan);
        }
        toast.success("Progress saved!");
      } else {
        toast.error("Failed to save progress");
        fetchPlan();
      }
    } catch (error) {
      console.error("Failed to mark done", error);
      toast.error("Failed to save progress");
      fetchPlan();
    }
  };

  const getDateHeader = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Reset time components for accurate comparison
    date.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    tomorrow.setHours(0, 0, 0, 0);

    if (date.getTime() === today.getTime()) return "Today";
    if (date.getTime() === tomorrow.getTime()) return "Tomorrow";
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  function handleclickclander() {
    navigate("/calendar")
  }

  // Calculate today's date string for filtering
  const todayStr = normalizeDate(new Date());

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans text-gray-800">
      <div className="max-w-5xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Schedule</h1>
            <p className="text-gray-500 text-sm">
              {plan ? `${plan.summary?.totalTopicsScheduled || 0} tasks scheduled` : "No active plan"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white p-1 rounded-lg border border-gray-200 flex items-center shadow-sm">
              <button onClick={() => setView('list')} className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium ${view === 'list' ? 'bg-gray-100 text-gray-900 shadow-sm' : 'text-gray-500'}`}>
                <List className="w-4 h-4" /> List
              </button>
              <button onClick={handleclickclander} className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium ${view === 'calendar' ? 'bg-gray-100 text-gray-900 shadow-sm' : 'text-gray-500'}`}>
                <Calendar className="w-4 h-4" /> Calendar
              </button>
            </div>
            <button onClick={() => setIsPlannerOpen(true)} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-md">
              <Plus className="w-4 h-4" /> Generate Plan
            </button>
          </div>
        </div>

        <div className="space-y-8">
          {loading ? (
            <div className="flex justify-center py-20 text-gray-400">Loading schedule...</div>
          ) : !plan || !plan.schedule || plan.schedule.length === 0 ? (
            <div className="p-10 text-center bg-white rounded-2xl border border-dashed border-gray-300">
              <div className="text-gray-400 mb-2">No active study plan found.</div>
              <p className="text-sm text-gray-500">Click "Generate Plan" to create your schedule!</p>
            </div>
          ) : (
            plan.schedule
              // --- FILTER ADDED HERE ---
              // This filters out any date that is less than today's date string
              .filter(day => normalizeDate(day.date) >= todayStr) 
              .map((day, dayIndex) => (
                <div key={dayIndex}>
                  <h2 className="text-lg font-bold text-gray-900 mb-3 ml-1">
                    {getDateHeader(day.date)}
                  </h2>

                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
                    {day.tasks.map((task, taskIndex) => (
                      <div key={taskIndex} className={`p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors hover:bg-gray-50 ${task.isCompleted ? 'bg-gray-50/50' : ''}`}>

                        <div className="flex items-start gap-4">
                          <div className={`mt-1 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${task.type === 'problem_solving' ? 'bg-blue-50 text-blue-600' : task.type === 'revision' ? 'bg-purple-50 text-purple-600' : 'bg-emerald-50 text-emerald-600'}`}>
                            {task.type === 'problem_solving' ? <Code2 className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
                          </div>
                          <div>
                            <h3 className={`font-semibold text-gray-900 text-base ${task.isCompleted ? 'line-through text-gray-400' : ''}`}>
                              {task.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 mt-1.5">
                              <span className="text-xs font-medium px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">Data Structures</span>
                              <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600 border border-gray-200 capitalize">{task.type.replace('_', ' ')}</span>
                              {task.notes && <span className="text-xs text-gray-400 border-l border-gray-300 pl-2 ml-1">{task.notes}</span>}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-6 ml-14 md:ml-0">
                          <div className="text-right">
                            <div className="text-sm font-medium text-gray-500">{task.allocatedHours}h</div>
                          </div>
                          <button
                            onClick={() => handleMarkDone(day.date, task.topicId)}
                            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all border ${task.isCompleted ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'}`}
                          >
                            {task.isCompleted ? <><Check className="w-4 h-4" /> Done</> : "Mark Done"}
                          </button>
                        </div>
                      </div>
                    ))}
                    {day.tasks.length === 0 && <div className="p-4 text-center text-gray-400 text-sm">Free Day! No tasks scheduled.</div>}
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
      <GenPlanner isOpen={isPlannerOpen} onClose={() => { setIsPlannerOpen(false); fetchPlan(); }} />
    </div>
  );
};

export default Schedule;