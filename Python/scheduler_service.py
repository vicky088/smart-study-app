import logging
import uuid
import traceback
from datetime import datetime, timezone, timedelta
from typing import List, Optional
from enum import Enum

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# --- Configuration ---
ALLOWED_ORIGINS = ["*"]
LOG_LEVEL = logging.INFO

logging.basicConfig(level=LOG_LEVEL, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

app = FastAPI(title="Study Plan Scheduler Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    error_msg = "".join(traceback.format_exception(None, exc, exc.__traceback__))
    logger.error(f"CRITICAL ERROR: {error_msg}")
    return JSONResponse(
        status_code=500,
        content={"message": "Internal Server Error", "details": str(exc)},
    )

# --- Models ---
class StudyMode(str, Enum):
    BALANCED = "balanced"
    INTENSIVE = "intensive"
    RELAXED = "relaxed"

class Constraints(BaseModel):
    maxHoursPerDay: float = 12.0
    revisionRatio: float = 0.0
    theoryRatio: float = 0.5
    practiceRatio: float = 0.5
    prioritizeDueSoon: bool = True

class Topic(BaseModel):
    id: str
    subject: str
    title: str
    estimatedHours: float
    hoursCompleted: float = 0.0
    dueDate: Optional[datetime] = None
    confidenceLevel: int = 3
    difficulty: str = "Medium"
    practiceType: str = "Theory"
    problemsToSolve: int = 0
    tags: List[str] = []

class GeneratePlanRequest(BaseModel):
    userId: Optional[str] = None
    generatedForRange: str
    totalDays: int
    dailyStudyHours: float
    studyMode: StudyMode = StudyMode.BALANCED
    constraints: Constraints
    topics: List[Topic]

class Task(BaseModel):
    topicId: str
    subjectId: str
    title: str
    allocatedHours: float
    type: str
    notes: str

class DaySchedule(BaseModel):
    date: str
    totalAllocatedHours: float
    tasks: List[Task]

class PlanSummary(BaseModel):
    totalTopicsScheduled: int
    totalHoursAllocated: float

class GeneratePlanResponse(BaseModel):
    studyPlanId: str
    generatedForRange: str
    totalDays: int
    dailyStudyHours: float
    createdAt: datetime
    schedule: List[DaySchedule]
    summary: PlanSummary

# --- Logic ---

def get_current_utc():
    return datetime.now(timezone.utc)

def calculate_priority_score(topic: Topic) -> float:
    score = 1000.0
    if topic.dueDate:
        now = get_current_utc()
        due = topic.dueDate
        if due.tzinfo is None:
            due = due.replace(tzinfo=timezone.utc)
        days = (due - now).days
        score = days * 2.0 
    
    if topic.difficulty.lower() == "hard":
        score -= 15 
    elif topic.difficulty.lower() == "medium":
        score -= 5
        
    score -= (5 - topic.confidenceLevel) * 2
    return score

# --- NEW: Time Slicing Logic ---
def fill_bucket_fair(budget: float, queue: List[dict], tasks: List[Task]):
    spent = 0.0
    
    # Max time one topic can consume per day to ensure variety
    MAX_PER_TOPIC_DAILY = 1.5 
    
    # We iterate through the queue to give everyone a chance
    # We use a copy of the list to iterate safely, but modify the original objects
    for topic in queue[:]: 
        
        # Stop if budget is exhausted
        remaining_budget = budget - spent
        if remaining_budget < 0.1:
            break
            
        needed = topic['remaining_hours']
        
        # Allocate: Cannot exceed budget, needed, or daily cap
        allocation = min(remaining_budget, needed, MAX_PER_TOPIC_DAILY)
        
        # Skip if allocation is negligible
        if allocation < 0.1:
            continue

        is_finished = allocation >= (needed - 0.01)
        
        tasks.append(Task(
            topicId=topic['id'],
            subjectId=topic['subject'],
            title=topic['title'] if is_finished else f"{topic['title']} (Part)",
            allocatedHours=round(allocation, 2),
            type=topic['practiceType'].lower().replace(" ", "_"),
            notes="Completed" if is_finished else "Continue next day"
        ))
        
        # Update topic state
        topic['remaining_hours'] -= allocation
        spent += allocation
        
        # If finished, remove from main queue so we don't pick it up tomorrow
        if is_finished:
            queue.remove(topic)
            
    return spent

def run_scheduling_algorithm(request: GeneratePlanRequest) -> GeneratePlanResponse:
    start_date = datetime.now()
    
    theory_queue = []
    practice_queue = []
    
    # 1. Process Topics
    for t in request.topics:
        est = float(t.estimatedHours) if t.estimatedHours else 0.0
        comp = float(t.hoursCompleted) if t.hoursCompleted else 0.0
        hours_needed = max(0.0, est - comp)
        
        if hours_needed > 0.1:
            try:
                t_dict = t.model_dump()
            except AttributeError:
                t_dict = t.dict()
            
            t_dict['remaining_hours'] = hours_needed
            t_dict['priority'] = calculate_priority_score(t)
            
            p_type = str(t.practiceType).lower()
            if "theory" in p_type or "learn" in p_type:
                theory_queue.append(t_dict)
            else:
                practice_queue.append(t_dict)

    # Sort by priority
    theory_queue.sort(key=lambda x: x['priority'])
    practice_queue.sort(key=lambda x: x['priority'])
    
    schedule_output = []
    total_hours_allocated = 0.0
    scheduled_ids = set()

    # 2. Schedule Days
    for day_idx in range(request.totalDays):
        import datetime as dt
        current_date_obj = start_date + dt.timedelta(days=day_idx)
        date_str = current_date_obj.strftime("%Y-%m-%d")
        
        day_tasks = []
        daily_total = request.dailyStudyHours
        
        rev_ratio = request.constraints.revisionRatio or 0.0
        theory_ratio = request.constraints.theoryRatio or 0.5
        prac_ratio = request.constraints.practiceRatio or 0.5
        
        rev_budget = daily_total * rev_ratio
        theory_budget = daily_total * theory_ratio
        practice_budget = daily_total * prac_ratio
        
        day_spent = 0.0

        # A. Revision
        if rev_budget > 0.1:
            day_tasks.append(Task(
                topicId="rev_generic",
                subjectId="Review",
                title="Daily Revision",
                allocatedHours=round(rev_budget, 2),
                type="revision",
                notes="Review previous topics"
            ))
            day_spent += rev_budget
        else:
            theory_budget += rev_budget

        # B. Theory (Fair Fill)
        used_theory = fill_bucket_fair(theory_budget, theory_queue, day_tasks)
        day_spent += used_theory
        
        unused_theory = theory_budget - used_theory
        practice_budget += unused_theory

        # C. Practice (Fair Fill)
        used_practice = fill_bucket_fair(practice_budget, practice_queue, day_tasks)
        day_spent += used_practice
        
        unused_practice = practice_budget - used_practice
        if unused_practice > 0.1 and theory_queue:
             used_more_theory = fill_bucket_fair(unused_practice, theory_queue, day_tasks)
             day_spent += used_more_theory

        for t in day_tasks:
            if t.topicId != "rev_generic":
                scheduled_ids.add(t.topicId)

        total_hours_allocated += day_spent
        
        schedule_output.append(DaySchedule(
            date=date_str,
            totalAllocatedHours=round(day_spent, 2),
            tasks=day_tasks
        ))

    return GeneratePlanResponse(
        studyPlanId=f"sp_{uuid.uuid4().hex[:8]}",
        generatedForRange=request.generatedForRange,
        totalDays=request.totalDays,
        dailyStudyHours=request.dailyStudyHours,
        createdAt=datetime.now(),
        schedule=schedule_output,
        summary=PlanSummary(
            totalTopicsScheduled=len(scheduled_ids),
            totalHoursAllocated=round(total_hours_allocated, 2)
        )
    )

@app.post("/generate-plan", response_model=GeneratePlanResponse)
async def generate_plan(request: GeneratePlanRequest):
    logger.info(f"Generating plan for {len(request.topics)} topics")
    return run_scheduling_algorithm(request)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)