import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { DataStoreService } from '../services/data-store.service';

export const examGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const dataStore = inject(DataStoreService);


  const examId = route.paramMap.get('examId');

  if (!examId) return true;

  const exam = dataStore.exams().find(e => e.id === examId);

  if (!exam) {
    router.navigate(['/not-found']);
    return false;
  }

  return true;
};
