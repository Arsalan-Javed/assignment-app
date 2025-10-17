import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseDetailComponent } from './course-detail.component';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { DataStoreService } from '../../services/data-store.service';
import { Course } from '../../models/course.model';
import { Exam } from '../../models/exam.model';
import { Week } from '../../models/week.model';
import { Topic } from '../../models/topic.model';

describe('CourseDetailComponent', () => {
  let component: CourseDetailComponent;
  let fixture: ComponentFixture<CourseDetailComponent>;
  let router: Router;

  const mockCourse: Course = {
    id: 'C1',
    title: 'Mock Course',
    teachers: ['Teacher A'],
  };

  const mockExam: Exam = {
    id: 'E1',
    courseId: 'C1',
    weekId: 'W1',
    title: 'Mock Exam',
    description: 'Description',
    startDate: '2025-10-17T00:00:00Z',
    startTime: '09:00',
    dueDate: '2025-10-18T00:00:00Z',
    dueTime: '11:00',
    attempts: 2,
    duration: 60,
    viewCorrectAnswer: true,
    isTodo: false,
    createdAt: '2025-10-17T00:00:00Z',
    updatedAt: '2025-10-17T00:00:00Z',
  };

  const mockWeek: Week = {
    id: 'W1',
    label: 'Week 1',
    start: '2025-01-01',
    end: '2025-01-07',
  };

  const mockTopics: Topic[] = [
    { icon: '', label: 'Videos', count: 0, total: 0, status: '', progress: 0 },
    {
      icon: '',
      label: 'Attachments',
      count: 0,
      total: 0,
      status: '',
      progress: 0,
    },
    {
      icon: '',
      label: 'Assignments',
      count: 0,
      total: 0,
      status: '',
      progress: 0,
    },
    {
      icon: '',
      label: 'Exams',
      count: 1,
      total: 1,
      status: 'Submitted',
      progress: 100,
    },
  ];

  const mockDataStoreService = {
    courses: () => [mockCourse],
    weeks: () => [mockWeek],
    exams: () => [mockExam],
    deleteExam: jest.fn(),
    toggleTodo: jest.fn(),
    exportJSON: jest.fn(() => JSON.stringify({ key: 'value' })),
    importJSON: jest.fn(),
    getWeek: () => jest.fn(() => mockWeek), // add getWeek to avoid template error
  };

  const mockActivatedRoute = {
    snapshot: {
      params: { courseId: 'C1', weekId: 'W1' },
    },
  };

  beforeEach(async () => {
    // Mock window.alert globally
    window.alert = jest.fn();

    await TestBed.configureTestingModule({
      imports: [CourseDetailComponent, RouterTestingModule],
      providers: [
        { provide: DataStoreService, useValue: mockDataStoreService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    jest.spyOn(router, 'navigate').mockImplementation(jest.fn());

    fixture = TestBed.createComponent(CourseDetailComponent);
    component = fixture.componentInstance;

    // Override topics to avoid undefined errors
    component.topics = mockTopics;
    component.selectedTopic = mockTopics[3]; // Exams topic

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load course data correctly', () => {
    expect(component.course.id).toBe('C1');
    expect(component.course.title).toBe('Mock Course');
  });

  it('should toggle import/export menu visibility', () => {
    component.showImportExportMenu = false;
    component.toggleImportExportMenu();
    expect(component.showImportExportMenu).toBe(true);
  });

  it('should set filter correctly', () => {
    component.setFilter('todo');
    expect(component.filter).toBe('todo');
  });

  it('should call deleteExam when deleting topic', () => {
    component.selectedTopic.label = 'Exams';
    component.deleteTopic('E1');
    expect(mockDataStoreService.deleteExam).toHaveBeenCalledWith('E1');
  });

  it('should call toggleTodo when marking exam as done', () => {
    component.selectedTopic.label = 'Exams';
    component.markAsDoneTopic('E1');
    expect(mockDataStoreService.toggleTodo).toHaveBeenCalledWith('E1');
  });

  it('should toggle menu correctly', () => {
    component.toggleMenu('menu1');
    expect(component.showMenu).toBe('menu1');
    component.toggleMenu('menu1');
    expect(component.showMenu).toBeNull();
  });

  it('should compute todoExamsCount correctly', () => {
    expect(component.todoExamsCount).toBe(0);
  });

  it('should navigate to exam detail when detailTopic is called', () => {
    component.selectedTopic.label = 'Exams';
    component.detailTopic('E1');
    expect(router.navigate).toHaveBeenCalledWith(['/courses/exams/E1']);
  });
});
