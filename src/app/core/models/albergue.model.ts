export interface AlbergueDto {
  id: number;
  usuarioId: number;
  logoUrl: string | null;
  nombre: string;
  ruc: string;
  anioFundacion: number;
  departamento: string;
  provincia: string;
  distrito: string;
  direccion: string;
  telefonoFijo: string | null;
  celular: string | null;
  emailContacto: string;
  descripcion: string;
  sitioWeb: string | null;
  responsableNombres: string;
  responsableApellidos: string;
  responsableDni: string;
  responsableCargo: string;
  estado: string;
  fechaRegistro: string;
}

export interface ActualizarAlbergueRequest {
  logoUrl?: string;
  nombre: string;
  anioFundacion: number;
  departamento: string;
  provincia: string;
  distrito: string;
  direccion: string;
  telefonoFijo?: string;
  celular?: string;
  emailContacto: string;
  descripcion: string;
  sitioWeb?: string;
  responsableNombres: string;
  responsableApellidos: string;
  responsableCargo: string;
}
