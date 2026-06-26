export interface RegistrationOption {
  key: 'adoptante' | 'albergue';
  title: string;
  description: string;
  highlights: string[];
  buttonLabel: string;
  accent: 'green' | 'blue';
  icon: string;
}
