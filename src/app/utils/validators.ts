import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const maxLengthCounter = (max: number) => (control: AbstractControl) => {
  if (control.value && control.value.length > max) {
    return { maxLengthExceeded: { actual: control.value.length, max } };
  }
  return null;
};

export const dueAfterStartValidator = (startKey = 'start', dueKey = 'due'): ValidatorFn => {
  return (group: AbstractControl): ValidationErrors | null => {
    const s = group.get(startKey)?.value;
    const d = group.get(dueKey)?.value;
    if (!s || !d) return null;
    const sT = new Date(s).getTime();
    const dT = new Date(d).getTime();
    return dT >= sT ? null : { dueBeforeStart: true };
  };
};
