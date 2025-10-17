import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { DataStoreService } from '../services/data-store.service';

export const courseGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const dataStore = inject(DataStoreService);

  const courseId = route.paramMap.get('courseId');
  if (!courseId) {
    router.navigate(['/not-found']);
    return false;
  }

  const course = dataStore.courses().find(c => c.id === courseId);
  if (!course) {
    router.navigate(['/not-found']);
    return false;
  }

  return true;
};
