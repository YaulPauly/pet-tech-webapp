export type AdopterGenderCode = 'M' | 'F' | 'OTRO';

export const ADOPTER_GENDER_OPTIONS: ReadonlyArray<{
  value: AdopterGenderCode;
  label: string;
}> = [
  { value: 'F', label: 'Femenino' },
  { value: 'M', label: 'Masculino' },
  { value: 'OTRO', label: 'Otro' },
];

export function getAdopterGenderLabel(value: string | null | undefined): string {
  return ADOPTER_GENDER_OPTIONS.find((option) => option.value === value)?.label ?? value ?? '';
}
