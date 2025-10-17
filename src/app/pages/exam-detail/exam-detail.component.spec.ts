import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExamDetailComponent } from './exam-detail.component';
import { RouterTestingModule } from '@angular/router/testing';
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DataStoreService } from '../../services/data-store.service';
import { Exam } from '../../models/exam.model';

describe('ExamDetailComponent', () => {
  let component: ExamDetailComponent;
  let fixture: ComponentFixture<ExamDetailComponent>;

  const mockExam: Exam = {
    id: '1',
    courseId: 'C1',
    weekId: 'W1',
    title: 'Mock Exam',
    description: 'This is a mock description',
    startDate: '2025-10-17T00:00:00Z',
    startTime: '09:00',
    dueDate: '2025-10-18T00:00:00Z',
    dueTime: '11:00',
    attempts: 2,
    duration: 60,
    viewCorrectAnswer: true,
    isTodo: false,
    createdAt: '2025-10-17T00:00:00Z',
    updatedAt: '2025-10-17T00:00:00Z'
  };

  const mockDataStoreService = {
    exams: () => [mockExam],
    deleteExam: jest.fn(),
  };

  const mockActivatedRoute = {
    snapshot: {
      paramMap: new Map([
        ['examId', '1'],
        ['courseId', 'C1'],
        ['weekId', 'W1'],
      ]),
    },
  };

  const mockLocation = { back: jest.fn() };

  beforeEach(async () => {
    // Mock window.alert globally
    window.alert = jest.fn();

    await TestBed.configureTestingModule({
      imports: [ExamDetailComponent, RouterTestingModule],
      providers: [
        { provide: DataStoreService, useValue: mockDataStoreService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Location, useValue: mockLocation },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ExamDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize exam from DataStoreService', () => {
    expect(component.exam).toEqual(mockExam);
  });

  it('should toggle menu visibility', () => {
    component.showMenu = false;
    component.toggleMenu();
    expect(component.showMenu).toBe(true);
  });

  it('should format time correctly', () => {
    const formatted = component.formatTime('14:30');
    expect(formatted).toMatch(/02:30 PM|2:30 PM/);
  });

  it('should call deleteExam and alert when deleting topic', () => {
    component.selectedTopic.label = 'Exams';
    component.exam = mockExam;
    component.deleteTopic('1');

    expect(mockDataStoreService.deleteExam).toHaveBeenCalledWith('1');
    expect(window.alert).toHaveBeenCalledWith('🗑️ Exam deleted successfully!');
    expect(mockLocation.back).toHaveBeenCalled();
  });
});
