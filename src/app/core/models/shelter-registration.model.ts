export interface RegisterShelterRequest {
  logoUrl?: string;
  nombre: string;
  ruc?: string;
  anioFundacion: number;
  departamento: string;
  provincia: string;
  distrito: string;
  direccion: string;
  telefonoFijo?: string;
  celular: string;
  emailContacto: string;
  descripcion: string;
  sitioWeb?: string;
  responsableNombres: string;
  responsableApellidos: string;
  responsableDni: string;
  responsableCargo: string;
  responsableEmail: string;
  password: string;
  confirmPassword: string;
  aceptaTerminos: boolean;
}

export type ShelterRegistrationPayload = RegisterShelterRequest;

export interface ShelterRegistrationDraft extends Omit<
  RegisterShelterRequest,
  'anioFundacion'
> {
  anioFundacion: number | null;
  logoUrl: string;
  ruc: string;
  telefonoFijo: string;
  sitioWeb: string;
}
