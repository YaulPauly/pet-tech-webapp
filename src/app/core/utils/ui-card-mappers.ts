import { AlbergueDto } from '../models/albergue.model';
import { MascotaDto } from '../models/mascota.model';
import { Pet } from '../models/pet.model';
import { Shelter } from '../models/shelter.model';

const PET_PLACEHOLDER =
  'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80';
const SHELTER_PLACEHOLDER =
  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80';

export function mapMascotaToPetCard(mascota: MascotaDto): Pet {
  return {
    id: mascota.id,
    name: mascota.nombre,
    type:
      mascota.especie === 'PERRO'
        ? 'Perro'
        : mascota.especie === 'GATO'
          ? 'Gato'
          : 'Otro',
    breed: mascota.raza,
    age: mascota.edadAnios === 1 ? '1 año' : `${mascota.edadAnios} años`,
    size: mapTamanoToCard(mascota.tamano),
    gender: mascota.sexo === 'HEMBRA' ? 'Hembra' : 'Macho',
    city: mascota.distrito,
    description: mascota.descripcion,
    imageUrl: mascota.fotoUrls[0] || PET_PLACEHOLDER,
    vaccinated: mascota.vacunado,
    sterilized: mascota.esterilizado,
    featured: mascota.estado === 'DISPONIBLE',
    tags: [mascota.departamento, mascota.provincia, mascota.estado],
  };
}

export function mapAlbergueToShelterCard(
  albergue: AlbergueDto,
  petsAvailable: number,
): Shelter {
  return {
    id: albergue.id,
    name: albergue.nombre,
    city: albergue.provincia,
    department: albergue.departamento,
    district: albergue.distrito,
    description: albergue.descripcion,
    imageUrl: albergue.logoUrl || SHELTER_PLACEHOLDER,
    specialties: [],
    petsAvailable,
    verified: albergue.estado === 'APROBADO',
    responseTime: '',
  };
}

function mapTamanoToCard(tamano: MascotaDto['tamano']): Pet['size'] {
  switch (tamano) {
    case 'PEQUENO':
      return 'Pequeno';
    case 'MEDIANO':
      return 'Mediano';
    default:
      return 'Grande';
  }
}
