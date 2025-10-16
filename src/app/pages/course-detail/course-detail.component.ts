import { Component } from '@angular/core';
import { DataStoreService } from '../../services/data-store.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Week } from '../../models/week.model';
import { CommonModule } from '@angular/common';
import { Course } from '../../models/course.model';
import { Topic } from '../../models/topic.model';
import { Exam } from '../../models/exam.model';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { ExamFormComponent } from '../../components/exam-form/exam-form.component';
import { NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-course-detail',
  imports: [CommonModule, SidebarComponent, ExamFormComponent],
  templateUrl: './course-detail.component.html',
})
export class CourseDetailComponent {
  courseId!: string;
  selectedWeekId!: string | null;
  filter: 'all' | 'todo' = 'all';
  course: Course = {} as Course;
  showModal = false;
  examFormModal = false;
  examFormMode: 'new' | 'edit' = 'new';
  selectedExam: any = null;
  showMenu: string | null = null;
  isMobile = window.innerWidth < 768;
  showImportExportMenu = false;
  breadcrumb: string = '';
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
  constructor(
    public store: DataStoreService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.course = this.store
      .courses()
      .find((c) => c.id === this.route.snapshot.params['courseId']) as Course;
    if (!this.course) {
      this.router.navigate(['/not-found']);
      return;
    }
    this.topics[3].count = this.store
      .exams()
      .filter((e) => e.courseId === this.course.id).length;
  }

  ngOnInit() {
    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth < 768;
    });
    this.courseId = this.route.snapshot.params['courseId'];
    const weekId = this.route.snapshot.params['weekId'];
    const weekExists = this.store.weeks().some((w) => w.id === weekId);

    if (!weekExists) {
      this.router.navigate(['/not-found']);
      return;
    }
    if (weekId) {
      this.selectedWeekId = weekId;
    } else {
      const first = this.store.weeks()[0];
      this.selectedWeekId = first?.id ?? null;
      if (first)
        this.router.navigate(['/courses', this.courseId, 'weeks', first.id], {
          replaceUrl: true,
        });
    }
  }

  toggleImportExportMenu() {
  this.showImportExportMenu = !this.showImportExportMenu;
}

  onWeekChange(next: Week) {
    this.selectedWeekId = next.id;
    this.router.navigate(['/courses', this.courseId, 'weeks', next.id]);
  }
  onPreviousWeek() {
    const weeks = this.store.weeks();
    const currentIndex = weeks.findIndex((w) => w.id === this.selectedWeekId);
    const prevIndex = Math.max(0, currentIndex - 1);
    this.onWeekChange(weeks[prevIndex]);
  }

  onNextWeek() {
    const weeks = this.store.weeks();
    const currentIndex = weeks.findIndex((w) => w.id === this.selectedWeekId);
    const nextIndex = Math.min(weeks.length - 1, currentIndex + 1);
    this.onWeekChange(weeks[nextIndex]);
  }

  setFilter(f: 'all' | 'todo') {
    this.filter = f;
  }
  get todoExamsCount(): number {
    return this.store
      .exams()
      .filter((e) => e.courseId === this.courseId && e.weekId == this.selectedWeekId && e.isTodo).length;
  }
  get todoExams(): Exam[] {
    const exams = this.store
      .exams()
      .filter(
        (e) => e.courseId === this.courseId && e.weekId === this.selectedWeekId
      );

    if (this.filter === 'todo') {
      return exams.filter((e) => e.isTodo);
    }

    return exams; // 'all'
  }
  selectTopic(topic: any) {
    this.selectedTopic = topic;
  }
  addNew() {
    if (this.selectedTopic.label === 'Exams') {
      if (this.isMobile) {
        this.router.navigate([
          `/courses/${this.courseId}/weeks/${this.selectedWeekId}/exams/new`,
        ]);
      } else {
        this.examFormMode = 'new';
        this.selectedExam = null;
        this.examFormModal = true;
        this.showModal = false;
      }
    }
  }

  detailTopic(id: string) {
    if (this.selectedTopic.label == 'Exams') {
      this.router.navigate([`/courses/exams/${id}`]);
    }
  }
  editTopic(id: string) {
    if (this.selectedTopic.label == 'Exams') {
      if (this.isMobile) {
        this.router.navigate([
          `/courses/${this.courseId}/weeks/${this.selectedWeekId}/exams/edit/${id}`,
        ]);
      } else {
        this.examFormMode = 'edit';
        this.selectedExam = this.store.exams().find((e) => e.id === id) || null;
        this.examFormModal = true;
        this.showMenu = null;
      }
    }
  }

  deleteTopic(id: string) {
    if (this.selectedTopic.label === 'Exams') {
      this.store.deleteExam(id);
      alert('🗑️ Exam deleted successfully!');
    }
    this.showMenu = null;
  }

  markAsDoneTopic(id: string) {
    if (this.selectedTopic.label === 'Exams') {
      this.store.toggleTodo(id);
      alert('✅ Exam marked as done!');
    }
    this.showMenu = null;
  }
  toggleMenu(id: string) {
    this.showMenu = this.showMenu === id ? null : id;
  }

  exportData() {
  const json = this.store.exportJSON();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'fa_local_data.json';
  a.click();

  URL.revokeObjectURL(url);
  this.showImportExportMenu = false;
}

importData(event: Event) {
  const input = event.target as HTMLInputElement;
  if (!input.files || !input.files[0]) return;

  const file = input.files[0];
  const reader = new FileReader();

  reader.onload = () => {
    try {
      const json = reader.result as string;
      this.store.importJSON(json);
      alert('✅ Data imported successfully!');
      window.location.reload();
    } catch (err) {
      alert('❌ Failed to import JSON file');
    }
  };

  reader.readAsText(file);
  this.showImportExportMenu = false;
}
}
