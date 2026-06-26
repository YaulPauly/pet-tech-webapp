export interface Shelter {
  id: number;
  name: string;
  city: string;
  department: string;
  district: string;
  description: string;
  imageUrl: string;
  specialties: string[];
  petsAvailable: number;
  verified: boolean;
  responseTime: string;
}
