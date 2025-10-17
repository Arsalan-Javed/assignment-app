import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExamFormComponent } from './exam-form.component';
import { DataStoreService } from '../../services/data-store.service';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { Exam } from '../../models/exam.model';

// Mock DataStoreService
const mockDataStore = {
  addExam: jest.fn(),
  updateExam: jest.fn() as jest.Mock,
};

// Mock Router
const mockRouter = {
  navigate: jest.fn(),
};

// Sample exam for edit/view
const sampleExam: Exam = {
  id: 'exam1',
  courseId: 'course1',
  weekId: 'week1',
  title: 'Sample Exam',
  description: 'Desc',
  startDate: '2025-10-17',
  startTime: '10:00',
  dueDate: '2025-10-18',
  dueTime: '12:00',
  attempts: 2,
  duration: 2,
  viewCorrectAnswer: true,
  createdAt: '2025-10-10',
};

describe('ExamFormComponent', () => {
  let component: ExamFormComponent;
  let fixture: ComponentFixture<ExamFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExamFormComponent, ReactiveFormsModule],
      providers: [
        { provide: DataStoreService, useValue: mockDataStore },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ExamFormComponent);
    component = fixture.componentInstance;

    // Set mandatory inputs
    component.courseId = 'course1';
    component.weekId = 'week1';
    component.mode = 'new';

    // Mock alert to prevent jsdom error
    jest.spyOn(window, 'alert').mockImplementation();

    fixture.detectChanges();
  });

  afterEach(() => {
    jest.clearAllMocks(); // Reset mocks after each test
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with default values', () => {
    expect(component.examForm).toBeDefined();
    const controls = component.examForm.controls;
    expect(controls['title']).toBeDefined();
    expect(controls['description']).toBeDefined();
    expect(controls['startDate']).toBeDefined();
    expect(controls['duration']).toBeDefined();
  });

  it('should patch form values in edit mode', () => {
    component.mode = 'edit';
    component.exam = sampleExam;
    component.ngOnInit();
    expect(component.examForm.value.title).toBe('Sample Exam');
    expect(component.examForm.value.duration).toBe(2);
  });

  it('should disable form in view mode', () => {
    component.mode = 'view';
    component.exam = sampleExam;
    component.ngOnInit();
    expect(component.examForm.disabled).toBe(true);
  });

  it('should validate dueAfterStartValidator', () => {
    const form = component.examForm;
    form.patchValue({
      startDate: '2025-10-18',
      startTime: '10:00',
      dueDate: '2025-10-17',
      dueTime: '09:00',
    });
    const error = component.dueAfterStartValidator(form);
    expect(error).toEqual({ dueBeforeStart: true });
  });

  it('should call addExam and emit formSaved on new exam submission', () => {
    const form = component.examForm;
    form.patchValue({
      title: 'Test Exam',
      description: 'Desc',
      startDate: '2025-10-17',
      startTime: '10:00',
      dueDate: '2025-10-18',
      dueTime: '12:00',
      duration: 2,
      attempts: 1,
      viewAnswer: true,
    });

    const emitSpy = jest.spyOn(component.formSaved, 'emit');
    component.onSubmit();

    expect(mockDataStore.addExam).toHaveBeenCalled();
    expect(emitSpy).toHaveBeenCalled();
  });

  it('should call updateExam on edit mode submission', () => {
    component.mode = 'edit';
    component.exam = sampleExam;
    component.ngOnInit();

    component.examForm.patchValue({
      title: 'Updated Exam',
      description: 'Desc',
      startDate: '2025-10-17',
      startTime: '10:00',
      dueDate: '2025-10-18',
      dueTime: '12:00',
      duration: 2,
      attempts: 1,
      viewAnswer: true,
    });

    const emitSpy = jest.spyOn(component.formSaved, 'emit');
    component.onSubmit();

    // Jest matcher for any object
    expect(mockDataStore.updateExam).toHaveBeenCalled();
    const args = mockDataStore.updateExam.mock.calls[0]; // first call
    expect(typeof args[1]).toBe('object');
    expect(emitSpy).toHaveBeenCalled();
  });

it('should navigate for mobile screen after submission', () => {
  // Mock window.innerWidth for Jasmine/Angular
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: 500
  });

  component.courseId = 'course1';
  component.weekId = 'week1';
  component.mode = 'new';

  // Fill form with valid data
  component.examForm.patchValue({
    title: 'Test Exam',
    description: 'Desc',
    startDate: '2025-10-17',
    startTime: '10:00',
    dueDate: '2025-10-18',
    dueTime: '12:00',
    duration: 2,
    attempts: 1,
    viewAnswer: true
  });

  component.onSubmit();

  expect(mockRouter.navigate).toHaveBeenCalled();
  expect(mockRouter.navigate.mock.calls[0][0]).toEqual([
  '/courses',
  'course1',
  'weeks',
  'week1'
]);
});


});
