import { Injectable, signal, computed } from '@angular/core';
import { StorageService } from './storage.service';
import { Course } from '../models/course.model';
import { Week } from '../models/week.model';
import { Exam } from '../models/exam.model';
import { uid } from '../utils/uid';
import { seedInitialData } from '../utils/seed';

@Injectable({ providedIn: 'root' })
export class DataStoreService {
  private readonly COURSES_KEY = 'fa_courses';
  private readonly WEEKS_KEY = 'fa_weeks';
  private readonly EXAMS_KEY = 'fa_exams';

  private storage = new StorageService();

  courses = signal<Course[]>(this.loadCourses());
  weeks = signal<Week[]>(this.loadWeeks());
  exams = signal<Exam[]>(this.loadExams());

  constructor() {
    if (!this.courses().length) {
      const seeded = seedInitialData();
      this.courses.set(seeded.courses);
      this.weeks.set(seeded.weeks);
      this.exams.set(seeded.exams);
      this.persistAll();
    }
  }

  // computed helpers
  getCourse = (id: string) => computed(() => this.courses().find(c => c.id === id));
  getWeek = (id: string) => computed(() => this.weeks().find(w => w.id === id));
  examsForWeek = (courseId: string, weekId: string) =>
  computed(() => this.exams().filter(e => e.courseId === courseId && e.weekId === weekId));

  persistAll() {
    this.storage.set(this.COURSES_KEY, this.courses());
    this.storage.set(this.WEEKS_KEY, this.weeks());
    this.storage.set(this.EXAMS_KEY, this.exams());
  }

  addExam(exam: Omit<Exam, 'id' | 'createdAt' | 'updatedAt'>) {
    const newExam: Exam = {
      ...exam,
      id: uid(),
      createdAt: new Date().toISOString()
    };
    this.exams.update(prev => [...prev, newExam]);
    this.storage.set(this.EXAMS_KEY, this.exams());
    return newExam;
  }

  updateExam(id: string, patch: Partial<Exam>) {
    this.exams.update(prev => prev.map(ex => ex.id === id ? { ...ex, ...patch, updatedAt: new Date().toISOString() } : ex));
    this.storage.set(this.EXAMS_KEY, this.exams());
  }

  deleteExam(id: string) {
    this.exams.update(prev => prev.filter(e => e.id !== id));
    this.storage.set(this.EXAMS_KEY, this.exams());
  }

  toggleTodo(id: string) {
    this.exams.update(prev => prev.map(e => e.id === id ? { ...e, isTodo: !e.isTodo, updatedAt: new Date().toISOString() } : e));
    this.storage.set(this.EXAMS_KEY, this.exams());
  }

  exportJSON() {
    return JSON.stringify({ courses: this.courses(), weeks: this.weeks(), exams: this.exams() }, null, 2);
  }

  importJSON(json: string) {
    const obj = JSON.parse(json);
    if (obj.courses) this.courses.set(obj.courses);
    if (obj.weeks) this.weeks.set(obj.weeks);
    if (obj.exams) this.exams.set(obj.exams);
    this.persistAll();
  }

  private loadCourses(): Course[] { return this.storage.get<Course[]>(this.COURSES_KEY) || []; }
  private loadWeeks(): Week[] { return this.storage.get<Week[]>(this.WEEKS_KEY) || []; }
  private loadExams(): Exam[] { return this.storage.get<Exam[]>(this.EXAMS_KEY) || []; }

}
