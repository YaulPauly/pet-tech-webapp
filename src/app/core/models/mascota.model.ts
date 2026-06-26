export type MascotaEspecie = 'PERRO' | 'GATO' | 'OTRO';
export type MascotaSexo = 'MACHO' | 'HEMBRA';
export type MascotaTamano = 'PEQUENO' | 'MEDIANO' | 'GRANDE';
export type MascotaEstado = 'DISPONIBLE' | 'RESERVADA' | 'ADOPTADA';

export interface MascotaDto {
  id: number;
  albergueId: number;
  nombre: string;
  especie: MascotaEspecie;
  raza: string;
  edadAnios: number;
  sexo: MascotaSexo;
  tamano: MascotaTamano;
  descripcion: string;
  departamento: string;
  provincia: string;
  distrito: string;
  estado: MascotaEstado;
  vacunado: boolean;
  esterilizado: boolean;
  fechaPublicacion: string;
  fotoUrls: string[];
}

export interface CrearMascotaRequest {
  albergueId: number;
  nombre: string;
  especie: MascotaEspecie;
  raza: string;
  edadAnios: number;
  sexo: MascotaSexo;
  tamano: MascotaTamano;
  descripcion: string;
  departamento: string;
  provincia: string;
  distrito: string;
  vacunado: boolean;
  esterilizado: boolean;
  fotoUrls: string[];
}

export interface ActualizarMascotaRequest {
  nombre: string;
  especie: MascotaEspecie;
  raza: string;
  edadAnios: number;
  sexo: MascotaSexo;
  tamano: MascotaTamano;
  descripcion: string;
  departamento: string;
  provincia: string;
  distrito: string;
  estado: MascotaEstado;
  vacunado: boolean;
  esterilizado: boolean;
  fotoUrls: string[];
}

export interface MascotaCreadaDto {
  id: number;
  albergueId: number;
  estado: MascotaEstado;
}

export interface MascotaQueryParams {
  especie?: MascotaEspecie;
  tamano?: MascotaTamano;
  edadMin?: number;
  edadMax?: number;
  departamento?: string;
  provincia?: string;
  distrito?: string;
  estado?: MascotaEstado;
  albergueId?: number;
}
