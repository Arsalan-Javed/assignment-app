import { Routes } from '@angular/router';
import { CourseDetailComponent } from './pages/course-detail/course-detail.component';
import { ExamCreateComponent } from './pages/exam-create/exam-create.component';
import { ExamDetailComponent } from './pages/exam-detail/exam-detail.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
    { path: '', redirectTo: '/courses/chem-1/weeks/w-1', pathMatch: 'full' },
    {
        path: 'courses/:courseId/weeks/:weekId',
        component: CourseDetailComponent
    },
    {
        path: 'courses/:courseId/weeks/:weekId/exams/:mode',
        component: ExamCreateComponent
    },
    {
        path: 'courses/:courseId/weeks/:weekId/exams/:mode/:examId',
        component: ExamCreateComponent
    },
    {
        path: 'courses/exams/:examId',
        component: ExamDetailComponent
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
