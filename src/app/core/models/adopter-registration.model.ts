export type RegisterAdopterGender = 'M' | 'F' | 'OTRO';

export interface RegisterAdopterRequest {
  nombres: string;
  apellidos: string;
  dni: string;
  fechaNacimiento: string;
  genero: RegisterAdopterGender;
  celular: string;
  departamento: string;
  provincia: string;
  distrito: string;
  direccion: string;
  email: string;
  password: string;
  confirmPassword: string;
  aceptaTerminos: boolean;
}

export type AdopterRegistrationPayload = RegisterAdopterRequest;

export interface AdopterRegistrationDraft extends Omit<RegisterAdopterRequest, 'genero'> {
  genero: RegisterAdopterGender | '';
}
