# 🧠 Smart Study AI

**Smart Study AI** is an intelligent study planner designed to help students manage their curriculum, track progress, and generate personalized daily schedules. By combining a React frontend, Node.js backend, and intelligent scheduling algorithms, it transforms a massive syllabus into manageable daily tasks.



## ✨ Features

### 📚 Subject & Topic Management
* **Syllabus Organization:** Break down subjects into detailed chapters and topics.
* **Metadata:** Assign estimated hours, difficulty levels (Easy/Medium/Hard), and priority to every topic.
* **Deadlines:** Set global target dates for subject completion.

### 📅 AI Study Planner
* **Auto-Generation:** Generate a 7-day or 30-day study plan instantly.
* **Smart Allocation:** The algorithm distributes topics based on your daily availability (hours per day) and your preferred learning style (e.g., 60% Theory, 20% Practice, 20% Revision).

### 📊 Progress Tracking
* **Visual Dashboards:** Real-time progress bars for each subject.
* **Analytics:** View distinct stats for "Topics Covered," "Hours Spent," and "Remaining Syllabus."

### 🗓️ Daily Schedule
* **Dynamic Agenda:** View exactly what you need to do "Today" and "Tomorrow."
* **Time Boxing:** Tasks are assigned specific time slots to prevent burnout.

### ✅ Task Completion & Feedback
* **Live Updates:** Mark tasks as "Done" to instantly update the overall progress.
* **Rescheduling:** If you miss a task, the AI suggests how to reshuffle the remaining work.

### 🛠️ Custom Constraints
* **Availability:** Define different working hours for weekends vs. weekdays.
* **Focus Areas:** Prioritize specific subjects for upcoming exams.

---

## 🛠️ Tech Stack

### Frontend
* **React.js**: (Hooks, Context API for state management)
* **Tailwind CSS**: For responsive and modern styling.
* **Lucide React**: For lightweight and clean icons.
* **Framer Motion**: (Optional) For smooth animations and transitions.

### Backend
* **Node.js & Express.js**: RESTful API architecture.
* **MongoDB**: NoSQL database for flexible storage of user schedules and subjects.
* **Mongoose**: ODM for data modeling.

### Tools & DevOps
* **Vite**: Fast frontend build tool.
* **Git/GitHub**: Version control.
* **JWT**: Secure user authentication.

---
2. Backend Setup
Navigate to the server folder and install dependencies:

Bash

cd backend
npm install
Create a .env file in the backend directory:

Code snippet

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
Start the server:

Bash

npm run dev
3. Frontend Setup
Open a new terminal, navigate to the client folder, and install dependencies:

Bash

cd frontend
npm install
Start the React application:

Bash

npm run dev
📂 Project Structure
Plaintext

smart-study-ai/
├── backend/
│   ├── models/       # Database schemas (User, Subject, Plan)
│   ├── routes/       # API endpoints (auth, planner, subjects)
│   ├── controllers/  # Logic for scheduling and data handling
│   └── server.js     # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI components (Navbar, Cards)
│   │   ├── pages/      # Dashboard, Planner, Profile
│   │   ├── context/    # Global state (AuthContext, DataContext)
│   │   └── assets/     # Images and icons
│   └── main.jsx
└── README.md
🤝 Contributing
Contributions are welcome! Please follow these steps:

Fork the repository.

Create a new branch (git checkout -b feature/AmazingFeature).

Commit your changes (git commit -m 'Add some AmazingFeature').

Push to the branch (git push origin feature/AmazingFeature).

Open a Pull Request.





