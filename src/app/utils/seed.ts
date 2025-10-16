import { Course } from '../models/course.model';
import { Week } from '../models/week.model';
import { Exam } from '../models/exam.model';
import { uid } from './uid';

export function seedInitialData(): { courses: Course[], weeks: Week[], exams: Exam[] } {
  const courseId = 'chem-1';
  const courses: Course[] = [
    {
      id: courseId,
      title: 'Chemistry',
      icon: 'images/chemistry.png',
      teachers: ['Dr. Bilal', 'Mr. Ali Raza'],
      level: '1',
      className: '02',
      completion: 80
    }
  ];

  // build 12 weeks starting from current week's Monday
  const weeks: Week[] = [];
  const base = new Date();
  // find Monday of current week
  const day = base.getDay();
  const diffToMonday = ((day + 6) % 7);
  const monday = new Date(base);
  monday.setDate(base.getDate() - diffToMonday);
  for (let i = 0; i < 12; i++) {
    const start = new Date(monday);
    start.setDate(monday.getDate() + i * 7);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    weeks.push({
      id: `w-${i + 1}`,
      label: `Week ${i + 1}`,
      start: start.toISOString().slice(0, 10),
      end: end.toISOString().slice(0, 10),
      description: `This is the description for week ${i + 1}.`,
    });
  }

  // sample exam in week 2
  const sampleExamStart = new Date(weeks[1].start + 'T09:00:00');
  const sampleDue = new Date(weeks[1].start + 'T11:00:00');
  const exams: Exam[] = [
    {
      id: uid('ex-'),
      courseId,
      weekId: weeks[1].id,
      title: 'Mid-term Chemistry Exam',
      description: 'Covers chapters 1–3. Bring calculator.',
      startDate: '2025-10-20',
      startTime: '09:00',
      dueDate: '2025-10-21',
      dueTime: '11:00',
      attempts: 1,
      duration: 120, // in minutes
      viewCorrectAnswer: true,
      isTodo: true,
      createdAt: new Date().toISOString()
    }
  ];

  return { courses, weeks, exams };
}
