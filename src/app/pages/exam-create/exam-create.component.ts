import { Component, inject } from '@angular/core';
import { ExamFormComponent } from '../../components/exam-form/exam-form.component';
import { CommonModule, Location } from '@angular/common';
import { Exam } from '../../models/exam.model';
import { ActivatedRoute, Router } from '@angular/router';
import { DataStoreService } from '../../services/data-store.service';

@Component({
  selector: 'app-exam-create',
  imports: [ExamFormComponent, CommonModule],
  templateUrl: './exam-create.component.html',
})
export class ExamCreateComponent {
  courseId!: string;
  weekId!: string;
  mode!: 'new' | 'edit' | 'view';
  examId?: string;
  examData?: Exam;

   private router = inject(Router);
  private route = inject(ActivatedRoute);
  public dataStore = inject(DataStoreService);
  public location = inject(Location);

  constructor(
  ) {
    this.courseId = this.route.snapshot.paramMap.get('courseId')!;
    this.weekId = this.route.snapshot.paramMap.get('weekId')!;
    this.mode = this.route.snapshot.paramMap.get('mode') as 'new' | 'edit' | 'view';
    this.examId = this.route.snapshot.paramMap.get('examId') || undefined;

    const courseExists = this.dataStore.courses().some(c => c.id === this.courseId);
    if (!courseExists) {
      this.router.navigate(['/not-found']);
      return;
    }

    const weekExists = this.dataStore.weeks().some(w => w.id === this.weekId);
    if (!weekExists) {
      this.router.navigate(['/not-found']);
      return;
    }
    if (this.examId) {
      this.examData = this.dataStore.exams().find(e => e.id === this.examId);
      if (!this.examData) {
        this.router.navigate(['/not-found']);
        return;
      }
    }
  }

  goBack() {
    this.location.back();
  }
}
