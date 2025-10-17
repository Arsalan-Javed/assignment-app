import { Routes } from '@angular/router';
import { CourseDetailComponent } from './pages/course-detail/course-detail.component';
import { ExamCreateComponent } from './pages/exam-create/exam-create.component';
import { ExamDetailComponent } from './pages/exam-detail/exam-detail.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { courseGuard } from './guards/course.guard';
import { weekGuard } from './guards/week.guard';
import { examGuard } from './guards/exam.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/courses/chem-1/weeks/w-1', pathMatch: 'full' },
    {
        path: 'courses/:courseId/weeks/:weekId',
        component: CourseDetailComponent,
        canActivate: [courseGuard, weekGuard],
    },
    {
        path: 'courses/:courseId/weeks/:weekId/exams/:mode',
        component: ExamCreateComponent,
        canActivate: [courseGuard, weekGuard],
    },
    {
        path: 'courses/:courseId/weeks/:weekId/exams/:mode/:examId',
        component: ExamCreateComponent,
        canActivate: [courseGuard, weekGuard, examGuard],
    },
    {
        path: 'courses/exams/:examId',
        component: ExamDetailComponent,
        canActivate: [examGuard],
    },
    {
        path: 'not-found',
        component: NotFoundComponent
    },
    {
        path: '**',
        component: NotFoundComponent
    }

];
