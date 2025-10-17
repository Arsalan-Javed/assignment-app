import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { DataStoreService } from '../services/data-store.service';

export const weekGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const dataStore = inject(DataStoreService);

  const weekId = route.paramMap.get('weekId');

  const week = dataStore.weeks().find(w => w.id === weekId );

  if (!week) {
    router.navigate(['/not-found']);
    return false;
  }

  return true;
};
