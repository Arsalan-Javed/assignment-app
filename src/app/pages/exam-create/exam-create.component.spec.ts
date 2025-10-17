import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExamCreateComponent } from './exam-create.component';
import { DataStoreService } from '../../services/data-store.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';


// Mock DataStoreService
const mockDataStore = {
  courses: jest.fn(() => [{ id: 'course1', title: 'Course 1' }]),
  weeks: jest.fn(() => [{ id: 'week1', title: 'Week 1' }]),
  exams: jest.fn(() => [{ id: 'exam1', courseId: 'course1', weekId: 'week1', title: 'Exam 1', startDate: '', startTime: '', dueDate: '', dueTime: '', attempts: 1, duration: 1, viewCorrectAnswer: true, createdAt: '' }])
};

// Mock Router
const mockRouter = {
  navigate: jest.fn()
};

// Mock ActivatedRoute
const mockActivatedRoute = {
  snapshot: {
    paramMap: {
      get: jest.fn((key: string) => {
        const params: Record<string, string> = {
          courseId: 'course1',
          weekId: 'week1',
          mode: 'new',
          examId: 'exam1'
        };
        return params[key] || null;
      })
    }
  }
};

// Mock Location
const mockLocation = {
  back: jest.fn()
};

describe('ExamCreateComponent', () => {
  let component: ExamCreateComponent;
  let fixture: ComponentFixture<ExamCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExamCreateComponent], // standalone component
      providers: [
        { provide: DataStoreService, useValue: mockDataStore },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Location, useValue: mockLocation }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ExamCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should set courseId, weekId, mode, and examId from route params', () => {
    expect(component.courseId).toBe('course1');
    expect(component.weekId).toBe('week1');
    expect(component.mode).toBe('new');
    expect(component.examId).toBe('exam1');
  });

  it('should get examData if examId is provided', () => {
    expect(component.examData).toBeDefined();
    expect(component.examData?.id).toBe('exam1');
  });

  it('should navigate to /not-found if course does not exist', () => {
    mockDataStore.courses.mockReturnValueOnce([]);
    TestBed.createComponent(ExamCreateComponent);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/not-found']);
  });

  it('should navigate to /not-found if week does not exist', () => {
    mockDataStore.courses.mockReturnValue([{ id: 'course1', title: 'Course 1' }]);
    mockDataStore.weeks.mockReturnValueOnce([]);
    TestBed.createComponent(ExamCreateComponent);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/not-found']);
  });

  it('should navigate to /not-found if exam does not exist', () => {
    mockDataStore.courses.mockReturnValue([{ id: 'course1', title: 'Course 1' }]);
    mockDataStore.weeks.mockReturnValue([{ id: 'week1', title: 'Course 1' }]);
    mockDataStore.exams.mockReturnValueOnce([]);
    TestBed.createComponent(ExamCreateComponent);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/not-found']);
  });

  it('goBack should call location.back()', () => {
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
  });
});
