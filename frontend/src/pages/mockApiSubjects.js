// src/api/mockApiSubjects.js

// IN-MEMORY DATA STORE (Resets on page reload)
let subjects = [
  {
    id: 'sub-1',
    semesterId: 'sem-1',
    name: 'Data Structures',
    color: 'blue',
    minorExamDate: '2025-11-20', // Example: Past date
    majorExamDate: '2025-12-24', // Example: Future date
  },
  {
    id: 'sub-2',
    semesterId: 'sem-1',
    name: 'System Design',
    color: 'purple',
    minorExamDate: null,
    majorExamDate: null,
  }
];

let topics = [
  { id: 'top-1', subjectId: 'sub-1', title: 'Arrays & Strings', isCompleted: true },
  { id: 'top-2', subjectId: 'sub-1', title: 'Linked Lists', isCompleted: false },
];

const DELAY = 300; // Simulate network latency

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const getSubjects = async (semesterId) => {
  await wait(DELAY);
  const relevantSubjects = subjects.filter(s => s.semesterId === semesterId);
  
  // Calculate derived stats (topics count, progress)
  return relevantSubjects.map(sub => {
    const subTopics = topics.filter(t => t.subjectId === sub.id);
    const totalTopics = subTopics.length;
    const completedTopics = subTopics.filter(t => t.isCompleted).length;
    const progress = totalTopics === 0 ? 0 : Math.round((completedTopics / totalTopics) * 100);
    
    return { ...sub, topicsCount: totalTopics, progress };
  });
};

export const createSubject = async (payload) => {
  await wait(DELAY);
  const newSubject = {
    id: `sub-${Date.now()}`,
    semesterId: payload.semesterId || 'sem-1',
    topicsCount: 0,
    progress: 0,
    ...payload,
  };
  subjects.push(newSubject);
  return newSubject;
};

export const updateSubject = async (id, payload) => {
  await wait(DELAY);
  subjects = subjects.map(s => (s.id === id ? { ...s, ...payload } : s));
  return subjects.find(s => s.id === id);
};

export const deleteSubject = async (id) => {
  await wait(DELAY);
  // Remove subject
  const subjectToDelete = subjects.find(s => s.id === id);
  subjects = subjects.filter(s => s.id !== id);
  
  // In a real DB, this might cascade. Here we just filter visuals.
  // We won't delete topics from memory to allow easy "Undo" for this mock
  return subjectToDelete;
};

// --- TOPIC APIs ---

export const getTopics = async (subjectId) => {
  await wait(DELAY);
  return topics.filter(t => t.subjectId === subjectId);
};

export const createTopic = async (payload) => {
  await wait(DELAY);
  const newTopic = {
    id: `top-${Date.now()}`,
    isCompleted: false,
    ...payload
  };
  topics.push(newTopic);
  return newTopic;
};

// Helper for Undo functionality (Mock specific)
export const restoreSubject = async (subject) => {
  await wait(DELAY);
  subjects.push(subject);
  return subject;
};