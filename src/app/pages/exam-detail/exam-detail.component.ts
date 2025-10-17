import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DataStoreService } from '../../services/data-store.service';
import { Exam } from '../../models/exam.model';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { Topic } from '../../models/topic.model';
import { ExamFormComponent } from '../../components/exam-form/exam-form.component';

@Component({
  selector: 'app-exam-detail',
  standalone: true,
  imports: [CommonModule, SidebarComponent, ExamFormComponent],
  templateUrl: './exam-detail.component.html',
})
export class ExamDetailComponent implements OnInit {
  exam!: Exam;
  showMenu = false;
  showModal: string | null = null;
  examFormModal = false;
  examFormMode: 'new' | 'edit' = 'new';
  selectedExam: Exam | null = null;
  isMobile = window.innerWidth < 768;
  courseId!: string;
  selectedWeekId!: string | null;
  topics: Topic[] = [
    {
      icon: 'images/video.png',
      label: 'Videos',
      count: 14,
      total: 33,
      status: 'Watched',
      progress: (14 / 33) * 100,
    },
    {
      icon: 'images/attachment.png',
      label: 'Attachments',
      count: 80,
      total: 102,
      status: 'Opened',
      progress: (80 / 102) * 100,
    },
    {
      icon: 'images/assignment.png',
      label: 'Assignments',
      count: 44,
      total: 55,
      status: 'Submitted',
      progress: (44 / 55) * 100,
    },
    {
      icon: 'images/exam.png',
      label: 'Exams',
      count: 28,
      total: 36,
      status: 'Submitted',
      progress: (28 / 36) * 100,
    },
  ];
  selectedTopic: Topic = this.topics[3];

   private router = inject(Router);
  private route = inject(ActivatedRoute);
  public store = inject(DataStoreService);
  public location = inject(Location);



  ngOnInit() {
    const examId = this.route.snapshot.paramMap.get('examId')!;
    this.courseId = this.route.snapshot.paramMap.get('courseId') || '';
    this.selectedWeekId = this.route.snapshot.paramMap.get('weekId') || null;
    this.exam = this.store.exams().find((e) => e.id === examId)!;

    this.exam = this.store.exams().find((e) => e.id === examId)!;

    if (!this.exam) {
      this.router.navigate(['/not-found']);
      return;
    }

    this.courseId = this.exam.courseId;
    this.selectedWeekId = this.exam.weekId;
  }

  refreshExam() {
  this.exam = this.store.exams().find(e => e.id === this.exam.id)!;
}

  formatTime(time: string): string {
    if (!time) return '';
    const [hours, minutes] = time.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes);
    return date
      .toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
      .toUpperCase();
  }
  goBack() {
    this.location.back();
  }

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }

  editTopic(id: string) {
    if (this.selectedTopic.label === 'Exams') {
      // For mobile users → navigate
      if (this.isMobile) {
        this.router.navigate([
          `/courses/${this.courseId}/weeks/${this.selectedWeekId}/exams/edit/${id}`,
        ]);
      } else {
        // For desktop users → open modal
        this.examFormMode = 'edit';
        this.selectedExam = this.store.exams().find((e) => e.id === id) || null;

        if (this.selectedExam) {
          this.examFormModal = true;
          this.showMenu = false;
        } else {
          alert('⚠️ Exam not found!');
        }
      }
    }
  }

  deleteTopic(id: string) {
    if (this.selectedTopic.label === 'Exams') {
      this.store.deleteExam(id);
      alert('🗑️ Exam deleted successfully!');
      this.location.back();
    }
    this.showMenu = false;
  }
}
