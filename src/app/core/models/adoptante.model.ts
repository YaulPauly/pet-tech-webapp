export type AdoptanteGenero = 'M' | 'F' | 'OTRO';

export interface AdoptanteDto {
  id: number;
  usuarioId: number;
  nombres: string;
  apellidos: string;
  dni: string;
  fechaNacimiento: string;
  genero: AdoptanteGenero;
  celular: string;
  departamento: string;
  provincia: string;
  distrito: string;
  direccion: string;
  fechaRegistro: string;
}

export interface ActualizarAdoptanteRequest {
  nombres: string;
  apellidos: string;
  genero: AdoptanteGenero;
  celular: string;
  departamento: string;
  provincia: string;
  distrito: string;
  direccion: string;
}
