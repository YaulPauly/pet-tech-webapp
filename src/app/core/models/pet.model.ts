export interface Pet {
  id: number;
  name: string;
  type: 'Perro' | 'Gato' | 'Otro';
  breed: string;
  age: string;
  size: 'Pequeno' | 'Mediano' | 'Grande';
  gender: 'Macho' | 'Hembra';
  city: string;
  description: string;
  imageUrl: string;
  vaccinated: boolean;
  sterilized: boolean;
  featured: boolean;
  tags: string[];
}
