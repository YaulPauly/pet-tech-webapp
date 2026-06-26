import { Injectable } from '@angular/core';

import { AboutCta, AboutHero, AboutStory } from '../models/about-page.model';
import { AdopterRegistrationDraft } from '../models/adopter-registration.model';
import { NavItem } from '../models/nav-item.model';
import { Pet } from '../models/pet.model';
import { RegistrationOption } from '../models/registration-option.model';
import { Shelter } from '../models/shelter.model';
import { ShelterRegistrationDraft } from '../models/shelter-registration.model';
import { StatItem } from '../models/stat-item.model';
import { ValueItem } from '../models/value-item.model';

@Injectable({
  providedIn: 'root',
})
export class MockDataService {
  private readonly navItems: NavItem[] = [
    { label: 'Adoptar', route: '/' },
    { label: 'Refugios', route: '/refugios' },
    { label: 'Sobre nosotros', route: '/sobre-nosotros' },
  ];

  private readonly pets: Pet[] = [
    {
      id: 1,
      name: 'Luna',
      type: 'Gato',
      breed: 'Carey rescatada',
      age: '2 años',
      size: 'Pequeno',
      gender: 'Hembra',
      city: 'Lima',
      description: 'Curiosa, tranquila y perfecta para departamentos con ventanas seguras.',
      imageUrl: this.createIllustration('Luna', 'Gata lista para adoptar', '#f8d86b', '#f4975c'),
      vaccinated: true,
      sterilized: true,
      featured: true,
      tags: ['Interior', 'Afectuosa'],
    },
    {
      id: 2,
      name: 'Bruno',
      type: 'Perro',
      breed: 'Mestizo mediano',
      age: '1 año',
      size: 'Mediano',
      gender: 'Macho',
      city: 'Miraflores',
      description: 'Activo y sociable. Ideal para familias que disfrutan paseos diarios.',
      imageUrl: this.createIllustration('Bruno', 'Companero para aventuras', '#77d7c8', '#2f7f73'),
      vaccinated: true,
      sterilized: false,
      featured: true,
      tags: ['Activo', 'Familiar'],
    },
    {
      id: 3,
      name: 'Mora',
      type: 'Gato',
      breed: 'Siames mestiza',
      age: '3 años',
      size: 'Pequeno',
      gender: 'Hembra',
      city: 'Barranco',
      description: 'Busca un hogar calmado y una rutina estable para recuperar confianza.',
      imageUrl: this.createIllustration('Mora', 'Dulce y observadora', '#c6b6ff', '#7058c8'),
      vaccinated: true,
      sterilized: true,
      featured: false,
      tags: ['Calmada', 'Rutina'],
    },
    {
      id: 4,
      name: 'Toby',
      type: 'Perro',
      breed: 'Cruce labrador',
      age: '4 años',
      size: 'Grande',
      gender: 'Macho',
      city: 'Surco',
      description: 'Equilibrado, protector y muy facil de integrar en hogares con patio.',
      imageUrl: this.createIllustration('Toby', 'Leal y paciente', '#8fd26d', '#3f7d35'),
      vaccinated: true,
      sterilized: true,
      featured: true,
      tags: ['Patio', 'Noble'],
    },
    {
      id: 5,
      name: 'Nina',
      type: 'Gato',
      breed: 'Mestiza tricolor',
      age: '8 meses',
      size: 'Pequeno',
      gender: 'Hembra',
      city: 'San Borja',
      description: 'Juguetona, inteligente y en etapa ideal para crear habitos positivos.',
      imageUrl: this.createIllustration('Nina', 'Energia y ternura', '#ffb5c2', '#e56d83'),
      vaccinated: true,
      sterilized: false,
      featured: true,
      tags: ['Juguetona', 'Curiosa'],
    },
    {
      id: 6,
      name: 'Simba',
      type: 'Gato',
      breed: 'Naranja de pelo corto',
      age: '1 año',
      size: 'Pequeno',
      gender: 'Macho',
      city: 'Jesus Maria',
      description: 'Seguro con personas, curioso con otros gatos y muy apegado al juego.',
      imageUrl: this.createIllustration('Simba', 'Explorador indoor', '#ffb36b', '#d5671f'),
      vaccinated: true,
      sterilized: true,
      featured: true,
      tags: ['Social', 'Jugueton'],
    },
  ];

  private readonly shelters: Shelter[] = [
    {
      id: 1,
      name: 'Huellitas de Amor',
      city: 'Medellin',
      department: 'Antioquia',
      district: 'Laureles',
      description: 'Dedicados al rescate y rehabilitacion de perros y gatos en situacion de abandono.',
      imageUrl: this.createIllustration('Huellitas', 'Medellin', '#d4d8c8', '#a5b295'),
      specialties: ['Perros', 'Gatos', 'Rehabilitacion'],
      petsAvailable: 45,
      verified: true,
      responseTime: '24 horas',
    },
    {
      id: 2,
      name: 'Amigos Peludos',
      city: 'Bogota',
      department: 'Cundinamarca',
      district: 'Chapinero',
      description: 'Refugio especializado en felinos y perros senior con acompanamiento medico integral.',
      imageUrl: this.createIllustration('Amigos', 'Bogota', '#5dc5c6', '#2f7f80'),
      specialties: ['Senior', 'Felinos', 'Medico'],
      petsAvailable: 28,
      verified: true,
      responseTime: '12 horas',
    },
    {
      id: 3,
      name: 'Santuario Esperanza',
      city: 'Cali',
      department: 'Valle del Cauca',
      district: 'Pance',
      description: 'Granja santuario que rescata animales en situaciones extremas y acompana su recuperacion.',
      imageUrl: this.createIllustration('Santuario', 'Cali', '#9ecb73', '#5f7c3b'),
      specialties: ['Recuperacion', 'Perros', 'Casos criticos'],
      petsAvailable: 35,
      verified: true,
      responseTime: '48 horas',
    },
    {
      id: 4,
      name: 'Patas Felices',
      city: 'Barranquilla',
      department: 'Atlantico',
      district: 'Norte Centro',
      description: 'Casa temporal para perros pequenos y medianos con enfoque en adopciones familiares.',
      imageUrl: this.createIllustration('Patas', 'Barranquilla', '#e8c6ab', '#b67a56'),
      specialties: ['Perros', 'Familias'],
      petsAvailable: 19,
      verified: true,
      responseTime: '36 horas',
    },
    {
      id: 5,
      name: 'Refugio El Bosque',
      city: 'Valencia',
      department: 'Cordoba',
      district: 'Centro',
      description: 'Espacio mixto para perros y gatos con protocolos de socializacion y seguimiento post-adopcion.',
      imageUrl: this.createIllustration('Bosque', 'Valencia', '#3e4348', '#1d1f22'),
      specialties: ['Socializacion', 'Perros', 'Gatos'],
      petsAvailable: 22,
      verified: true,
      responseTime: '24 horas',
    },
    {
      id: 6,
      name: 'Proteccion Nacional',
      city: 'Zaragoza',
      department: 'Antioquia',
      district: 'Centro',
      description: 'Red colaborativa con voluntariado, rescates de urgencia y preparacion para adopciones seguras.',
      imageUrl: this.createIllustration('Proteccion', 'Zaragoza', '#59524f', '#1f1b1a'),
      specialties: ['Urgencias', 'Voluntariado'],
      petsAvailable: 14,
      verified: true,
      responseTime: '24 horas',
    },
  ];

  private readonly stats: StatItem[] = [
    {
      value: '250+',
      label: 'mascotas conectadas',
      description: 'Perfiles listos para encontrar un hogar compatible.',
    },
    {
      value: '34',
      label: 'refugios activos',
      description: 'Organizaciones con procesos de adopcion claros y seguimiento.',
    },
    {
      value: '92%',
      label: 'matches respondidos',
      description: 'Solicitudes con acompanamiento desde el primer contacto.',
    },
  ];

  private readonly values: ValueItem[] = [
    {
      title: 'Match con contexto',
      description: 'No solo mostramos fotos. Priorizamos energia, rutina y necesidades reales.',
      icon: 'pi pi-heart-fill',
    },
    {
      title: 'Proceso simple',
      description: 'Mocks hoy, API manana. La estructura ya queda lista para conectar formularios y filtros.',
      icon: 'pi pi-bolt',
    },
    {
      title: 'Refugios visibles',
      description: 'Cada refugio tiene identidad propia, especialidades y tiempos de respuesta claros.',
      icon: 'pi pi-building-columns',
    },
  ];

  private readonly footerLinks = [
    { label: 'Privacidad', href: '#' },
    { label: 'Terminos', href: '#' },
    { label: 'Contacto', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
  ];

  private readonly homeImpact = {
    title: 'Tu impacto',
    subtitle: 'Estado de tu ultima solicitud',
    description:
      'Sigue el avance de tu proceso y revisa novedades del refugio sin salir de la pantalla principal.',
    requestPetName: 'Luna',
    requestStatus: 'En revision por el refugio',
    requestBadge: 'Pendiente',
    actionLabel: 'Ver detalles',
  };

  private readonly aboutHero: AboutHero = {
    badge: 'Nuestra Visión',
    title: 'Nuestra misión: Un hogar para cada huellita',
    subtitle:
      'Construyendo puentes de amor y responsabilidad entre familias y mascotas que esperan una segunda oportunidad.',
    imageUrl:
      'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1600&q=80',
  };

  private readonly aboutStory: AboutStory = {
    title: 'Quiénes Somos',
    paragraphs: [
      'En AdoptaTech, creemos que la adopcion de mascotas debe ser un proceso seguro, transparente y lleno de empatia. Nacimos con la vision de crear la primera plataforma integral disenada para centralizar y profesionalizar la adopcion en Peru.',
      'Trabajamos de la mano con refugios certificados, proporcionandoles las herramientas tecnologicas necesarias para gestionar sus rescates de manera eficiente, mientras ofrecemos a los adoptantes una experiencia confiable y estructurada para encontrar a su nuevo mejor amigo.',
    ],
    ctaLabel: 'Conoce a nuestro equipo',
    imageUrl:
      'https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?auto=format&fit=crop&w=1200&q=80',
  };

  private readonly aboutValues: ValueItem[] = [
    {
      title: 'Responsabilidad',
      description:
        'Aseguramos procesos rigurosos para garantizar que cada mascota vaya a un hogar preparado y comprometido a largo plazo.',
      icon: 'pi pi-verified',
    },
    {
      title: 'Transparencia',
      description:
        'Mantenemos informacion clara y actualizada sobre el estado de salud, historial y necesidades de cada animal.',
      icon: 'pi pi-eye',
    },
    {
      title: 'Compromiso Animal',
      description:
        'El bienestar del animal es el centro de todas nuestras decisiones, priorizando siempre su calidad de vida.',
      icon: 'pi pi-heart-fill',
    },
  ];

  private readonly aboutStats: StatItem[] = [
    {
      value: '+5000',
      label: 'Mascotas Adoptadas',
      description: 'Familias felices y completas.',
    },
    {
      value: '+100',
      label: 'Refugios Aliados',
      description: 'Red nacional de apoyo.',
    },
    {
      value: '24/7',
      label: 'Soporte Continuo',
      description: 'Para refugios y adoptantes.',
    },
    {
      value: '98%',
      label: 'Éxito en Adopción',
      description: 'Hogares definitivos seguros.',
    },
  ];

  private readonly aboutCta: AboutCta = {
    title: '¿Listo para cambiar una vida?',
    description:
      'Miles de mascotas estan esperando la oportunidad de formar parte de una familia. Tu proximo mejor amigo podria estar a un clic de distancia.',
    buttonLabel: 'Ver mascotas en adopcion',
    buttonRoute: '/',
  };

  private readonly registrationOptions: RegistrationOption[] = [
    {
      key: 'adoptante',
      title: 'Quiero adoptar',
      description: 'Soy una persona que busca darle un hogar amoroso y responsable a una mascota rescatada.',
      highlights: [
        'Explora el catalogo de mascotas',
        'Envia solicitudes de adopcion',
        'Comunicate directo con albergues',
      ],
      buttonLabel: 'Registrarme como adoptante',
      accent: 'green',
      icon: 'pi pi-user',
    },
    {
      key: 'albergue',
      title: 'Soy un albergue',
      description: 'Represento a una organizacion, refugio o rescatista independiente que da en adopcion.',
      highlights: [
        'Publica perfiles de tus mascotas',
        'Gestiona todas las solicitudes',
        'Filtra y evalua postulantes',
      ],
      buttonLabel: 'Registrarme como albergue',
      accent: 'blue',
      icon: 'pi pi-home',
    },
  ];

  private readonly registrationVisual = {
    title: 'Unete a AdoptaTech',
    description:
      'El primer paso para encontrar a tu nuevo mejor amigo o ayudar a mas animales a encontrar un hogar.',
    imageUrl:
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=80',
    sealTitle: 'PET ADOPT',
    sealSubtitle: 'YOUR NEW BEST FRIEND AWAITS!',
  };

  private readonly adopterRegistrationDraft: AdopterRegistrationDraft = {
    nombres: '',
    apellidos: '',
    dni: '',
    fechaNacimiento: '',
    genero: '',
    celular: '',
    departamento: '',
    provincia: '',
    distrito: '',
    direccion: '',
    email: '',
    password: '',
    confirmPassword: '',
    aceptaTerminos: false,
  };

  private readonly shelterRegistrationDraft: ShelterRegistrationDraft = {
    logoUrl: '',
    nombre: '',
    ruc: '',
    anioFundacion: null,
    departamento: '',
    provincia: '',
    distrito: '',
    direccion: '',
    telefonoFijo: '',
    celular: '',
    emailContacto: '',
    descripcion: '',
    sitioWeb: '',
    responsableNombres: '',
    responsableApellidos: '',
    responsableDni: '',
    responsableCargo: '',
    responsableEmail: '',
    password: '',
    confirmPassword: '',
    aceptaTerminos: false,
  };

  getNavItems(): NavItem[] {
    return [...this.navItems];
  }

  getFeaturedPets(): Pet[] {
    return this.pets.filter((pet) => pet.featured);
  }

  getAllPets(): Pet[] {
    return [...this.pets];
  }

  getShelters(): Shelter[] {
    return [...this.shelters];
  }

  getHomeStats(): StatItem[] {
    return [...this.stats];
  }

  getValues(): ValueItem[] {
    return [...this.values];
  }

  getShelterFilters(): string[] {
    return ['Todos', ...new Set(this.shelters.map((shelter) => shelter.district))];
  }

  getShelterDepartments() {
    return ['Todos', ...new Set(this.shelters.map((shelter) => shelter.department))];
  }

  getShelterCities(department = 'Todos') {
    const shelters =
      department === 'Todos'
        ? this.shelters
        : this.shelters.filter((shelter) => shelter.department === department);

    return ['Todos', ...new Set(shelters.map((shelter) => shelter.city))];
  }

  getFooterLinks() {
    return [...this.footerLinks];
  }

  getHomeImpact() {
    return { ...this.homeImpact };
  }

  getAboutHero() {
    return { ...this.aboutHero };
  }

  getAboutStory() {
    return {
      ...this.aboutStory,
      paragraphs: [...this.aboutStory.paragraphs],
    };
  }

  getAboutValues() {
    return [...this.aboutValues];
  }

  getAboutStats() {
    return [...this.aboutStats];
  }

  getAboutCta() {
    return { ...this.aboutCta };
  }

  getRegistrationOptions() {
    return this.registrationOptions.map((option) => ({
      ...option,
      highlights: [...option.highlights],
    }));
  }

  getRegistrationVisual() {
    return { ...this.registrationVisual };
  }

  getAdopterRegistrationDraft() {
    return { ...this.adopterRegistrationDraft };
  }

  getShelterRegistrationDraft() {
    return { ...this.shelterRegistrationDraft };
  }

  private createIllustration(
    title: string,
    subtitle: string,
    start: string,
    end: string,
  ): string {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${start}" />
            <stop offset="100%" stop-color="${end}" />
          </linearGradient>
        </defs>
        <rect width="640" height="420" rx="40" fill="url(#bg)" />
        <circle cx="480" cy="90" r="68" fill="rgba(255,255,255,0.22)" />
        <circle cx="150" cy="320" r="110" fill="rgba(255,255,255,0.16)" />
        <rect x="52" y="52" width="180" height="40" rx="20" fill="rgba(255,255,255,0.3)" />
        <rect x="52" y="270" width="280" height="86" rx="24" fill="rgba(16,24,40,0.18)" />
        <text x="52" y="190" fill="#ffffff" font-size="54" font-family="Segoe UI, sans-serif" font-weight="700">${title}</text>
        <text x="52" y="330" fill="#ffffff" font-size="28" font-family="Segoe UI, sans-serif">${subtitle}</text>
      </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }
}
