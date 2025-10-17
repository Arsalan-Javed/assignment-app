import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { DataStoreService } from '../../services/data-store.service';
import { Exam } from '../../models/exam.model';

@Component({
  selector: 'app-exam-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './exam-form.component.html',
})
export class ExamFormComponent implements OnInit {
  @Input() exam?: Exam; // Used for edit/view
  @Input() mode!: 'new' | 'edit' | 'view';
  @Input() courseId!: string;
  @Input() weekId!: string;
  @Output() formSaved = new EventEmitter<void>();

  examForm!: FormGroup;
  attempts = [1, 2, 3, 4, 5, 6];
  maxDescLength = 500;

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private dataStore = inject(DataStoreService);

  ngOnInit() {
    this.examForm = this.fb.group(
      {
        title: ['', Validators.required],
        description: ['', Validators.required],
        startDate: ['', Validators.required],
        startTime: ['', Validators.required],
        dueDate: ['', Validators.required],
        dueTime: ['', Validators.required],
        duration: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],
        attempts: [null, Validators.required],
        viewAnswer: [null, Validators.required],
      },
      { validators: [this.dueAfterStartValidator] }
    );

    // ✅ Patch form if editing or viewing
    if (this.exam) {
      this.examForm.patchValue(this.exam);
    }

    // ✅ Disable form if in view-only mode
    if (this.mode === 'view') {
      this.examForm.disable();
    }
  }

  dueAfterStartValidator(group: FormGroup) {
    const startDate = group.get('startDate')?.value;
    const startTime = group.get('startTime')?.value;
    const dueDate = group.get('dueDate')?.value;
    const dueTime = group.get('dueTime')?.value;

    if (!startDate || !startTime || !dueDate || !dueTime) {
      return null;
    }

    const start = new Date(`${startDate}T${startTime}`);
    const due = new Date(`${dueDate}T${dueTime}`);

    return due >= start ? null : { dueBeforeStart: true };
  }

onSubmit() {
  if (this.examForm.invalid) {
    this.examForm.markAllAsTouched();
    return;
  }

  const examData = {
    ...this.examForm.value,
    courseId: this.courseId,
    weekId: this.weekId,
  };

  if (this.mode === 'new') {
    this.dataStore.addExam(examData);
    alert('✅ Exam created successfully!');
    this.formSaved.emit();
  } else if (this.mode === 'edit' && this.exam?.id) {
    this.dataStore.updateExam(this.exam.id, examData);
    alert('✅ Exam updated successfully!');
    this.formSaved.emit();
  }

  // ✅ Only navigate when it's opened as a separate route (mobile view)
  if (window.innerWidth <= 768) {
    this.router.navigate(['/courses', this.courseId, 'weeks', this.weekId]);
  }
}

  
}
