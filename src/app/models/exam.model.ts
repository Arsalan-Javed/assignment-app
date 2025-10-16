export interface Exam {
  id: string;
  courseId: string;
  weekId: string;
  title: string;
  description?: string;
  startDate: string; // ISO
  startTime: string; // ISO
  dueDate: string;   // ISO
  dueTime: string;
  attempts: number; 
  duration: number;     // 1-6
  viewCorrectAnswer: boolean;
  isTodo?: boolean;
  createdAt: string;
  updatedAt?: string;
}
