import {
  AbstractControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';

export const REGISTRATION_PATTERNS = {
  dni: /^\d{8}$/,
  ruc: /^\d{11}$/,
  celular: /^9\d{8}$/,
  telefonoFijo: /^\d{7,9}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
} as const;

export function exactPatternValidator(pattern: RegExp, errorKey: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = `${control.value ?? ''}`.trim();

    if (!value) {
      return null;
    }

    return pattern.test(value) ? null : { [errorKey]: true };
  };
}

export function optionalExactPatternValidator(pattern: RegExp, errorKey: string): ValidatorFn {
  return exactPatternValidator(pattern, errorKey);
}

export function allowedValuesValidator(values: readonly string[], errorKey: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = `${control.value ?? ''}`.trim();

    if (!value) {
      return null;
    }

    return values.includes(value) ? null : { [errorKey]: true };
  };
}

export function yearRangeValidator(min: number, max: number, errorKey: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === undefined || control.value === '') {
      return null;
    }

    const year = Number(control.value);

    if (!Number.isInteger(year) || year < min || year > max) {
      return { [errorKey]: true };
    }

    return null;
  };
}

export function optionalUrlValidator(errorKey: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = `${control.value ?? ''}`.trim();

    if (!value) {
      return null;
    }

    try {
      const url = new URL(value);
      const isHttp = url.protocol === 'http:' || url.protocol === 'https:';
      return isHttp ? null : { [errorKey]: true };
    } catch {
      return { [errorKey]: true };
    }
  };
}

export function matchingFieldsValidator(
  sourceField: string,
  targetField: string,
  errorKey: string,
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const form = control as FormGroup;
    const source = form.get(sourceField);
    const target = form.get(targetField);

    if (!source || !target) {
      return null;
    }

    if (!target.value) {
      clearError(target, errorKey);
      return null;
    }

    if (source.value !== target.value) {
      setError(target, errorKey);
      return { [errorKey]: true };
    }

    clearError(target, errorKey);
    return null;
  };
}

function setError(control: AbstractControl, errorKey: string): void {
  const currentErrors = control.errors ?? {};

  if (currentErrors[errorKey]) {
    return;
  }

  control.setErrors({ ...currentErrors, [errorKey]: true });
}

function clearError(control: AbstractControl, errorKey: string): void {
  if (!control.errors?.[errorKey]) {
    return;
  }

  const { [errorKey]: removed, ...rest } = control.errors;
  void removed;
  control.setErrors(Object.keys(rest).length ? rest : null);
}
