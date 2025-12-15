import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths,
  parseISO 
} from 'date-fns';
import { ChevronLeft, ChevronRight, BookOpen, Code2, RefreshCw, Check, Clock, Calendar as CalIcon, List } from "lucide-react";
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const API_BASE = "http://localhost:3004/api/v1/scheduler";

const formatDateKey = (date) => format(date, 'yyyy-MM-dd');

const Calendars = () => {
  const navigate = useNavigate();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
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
      toast.error("Could not load calendar data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, []);

  const handleMarkDone = async (date, topicId) => {
    if (!plan) return;

    const targetDateKey = formatDateKey(date);
    
    // Optimistic UI update
    const optimisticPlan = {
      ...plan,
      schedule: plan.schedule.map(day => {
        if (formatDateKey(new Date(day.date)) !== targetDateKey) return day;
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

      if (resp?.data?.success && resp.data.plan) {
        setPlan(resp.data.plan);
        toast.success("Progress saved!");
      }
    } catch (error) {
      console.error("Failed to mark done", error);
      toast.error("Failed to save progress");
      fetchPlan(); // Revert on error
    }
  };

  const renderCalendar = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const dayInterval = eachDayOfInterval({ start: startDate, end: endDate });

    return (
      <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((dayName) => (
          <div key={dayName} className="bg-gray-50 py-2 text-center text-xs font-semibold text-gray-500 uppercase tracking-wide">
            {dayName}
          </div>
        ))}
        {dayInterval.map((dayItem, idx) => {
          const dayKey = formatDateKey(dayItem);
          
          // Find data for this specific day from the plan
          const dayData = plan?.schedule?.find(s => 
            formatDateKey(new Date(s.date)) === dayKey
          );

          const hasTheory = dayData?.tasks?.some(t => t.type === 'theory' || t.type === 'concept');
          const hasPractice = dayData?.tasks?.some(t => t.type === 'problem_solving');
          const hasRevision = dayData?.tasks?.some(t => t.type === 'revision');

          const isSelected = isSameDay(dayItem, selectedDate);
          const isCurrentMonth = isSameMonth(dayItem, monthStart);

          return (
            <div
              key={idx}
              onClick={() => setSelectedDate(dayItem)}
              className={`min-h-[100px] bg-white p-2 cursor-pointer transition-colors relative group
                ${!isCurrentMonth ? "text-gray-300 bg-gray-50" : "text-gray-700"}
                ${isSelected ? "bg-blue-50 ring-2 ring-inset ring-blue-500 z-10" : "hover:bg-gray-50"}
              `}
            >
              <div className="flex justify-between items-start">
                <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${isSameDay(dayItem, new Date()) ? 'bg-blue-600 text-white' : ''}`}>
                  {format(dayItem, "d")}
                </span>
                {dayData && (
                   <span className="text-[10px] font-medium text-gray-400">{dayData.totalAllocatedHours}h</span>
                )}
              </div>

              <div className="flex gap-1 mt-2 flex-wrap content-end">
                {hasTheory && <div className="w-2 h-2 rounded-full bg-emerald-400" title="Theory"></div>}
                {hasPractice && <div className="w-2 h-2 rounded-full bg-blue-400" title="Practice"></div>}
                {hasRevision && <div className="w-2 h-2 rounded-full bg-amber-400" title="Revision"></div>}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const selectedDateKey = formatDateKey(selectedDate);
  const selectedDayData = plan?.schedule?.find(s => 
    formatDateKey(new Date(s.date)) === selectedDateKey
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Study Calendar</h1>
            <p className="text-gray-500 text-sm">Track your progress day by day</p>
          </div>

          <div className="flex items-center gap-3">
             <div className="bg-white p-1 rounded-lg border border-gray-200 flex items-center shadow-sm">
              <button onClick={() => navigate('/schedule')} className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium text-gray-500 hover:text-gray-900">
                <List className="w-4 h-4" /> List
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium bg-gray-100 text-gray-900 shadow-sm">
                <CalIcon className="w-4 h-4" /> Calendar
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 hover:bg-gray-100 rounded-full">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h2 className="text-lg font-bold text-gray-900">
                {format(currentMonth, "MMMM yyyy")}
              </h2>
              <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 hover:bg-gray-100 rounded-full">
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {loading ? (
               <div className="h-96 flex items-center justify-center bg-white rounded-xl border border-gray-200">
                 <RefreshCw className="w-6 h-6 animate-spin text-blue-500" />
               </div>
            ) : (
              renderCalendar()
            )}
            
            <div className="flex gap-4 text-xs text-gray-500 px-2">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-400"></div> Theory</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-400"></div> Practice</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-400"></div> Revision</div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden sticky top-6">
              <div className="p-6 bg-blue-50/50 border-b border-blue-100">
                <h3 className="text-lg font-bold text-gray-900">
                  {format(selectedDate, "EEEE, MMM do")}
                </h3>
                <div className="flex items-center gap-2 mt-1 text-sm text-blue-700">
                  <Clock className="w-4 h-4" />
                  <span>{selectedDayData ? `${selectedDayData.totalAllocatedHours} hours scheduled` : "No study planned"}</span>
                </div>
              </div>

              <div className="p-4 space-y-4 max-h-[500px] overflow-y-auto">
                {!selectedDayData || !selectedDayData.tasks.length ? (
                  <div className="text-center py-10 text-gray-400">
                    <p>No tasks for this day.</p>
                    <button onClick={() => navigate('/schedule')} className="mt-2 text-blue-600 text-sm font-medium hover:underline">
                      Go to Planner
                    </button>
                  </div>
                ) : (
                  selectedDayData.tasks.map((task, idx) => (
                    <div key={idx} className={`group p-4 rounded-xl border transition-all hover:shadow-md ${task.isCompleted ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-100'}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 
                            ${task.type === 'problem_solving' ? 'bg-blue-100 text-blue-600' : 
                              task.type === 'revision' ? 'bg-amber-100 text-amber-600' : 
                              'bg-emerald-100 text-emerald-600'}`}>
                            {task.type === 'problem_solving' ? <Code2 className="w-4 h-4" /> : 
                             task.type === 'revision' ? <RefreshCw className="w-4 h-4" /> : 
                             <BookOpen className="w-4 h-4" />}
                          </div>
                          <div>
                            <h4 className={`text-sm font-semibold text-gray-900 ${task.isCompleted ? 'line-through text-gray-500' : ''}`}>
                              {task.title}
                            </h4>
                            <div className="flex flex-wrap gap-2 mt-1.5">
                              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 uppercase">
                                {task.type.replace('_', ' ')}
                              </span>
                              <span className="text-[10px] text-gray-400 flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {task.allocatedHours}h
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <button 
                          onClick={() => handleMarkDone(selectedDate, task.topicId)}
                          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all border
                            ${task.isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-gray-300 text-gray-300 hover:border-emerald-400 hover:text-emerald-400'}
                          `}
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Calendars;