import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'refugios',
    loadComponent: () =>
      import('./features/shelters/shelters.component').then(
        (m) => m.SheltersComponent,
      ),
  },
  {
    path: 'refugios/:id',
    loadComponent: () =>
      import('./features/shelters/shelter-detail.component').then(
        (m) => m.ShelterDetailComponent,
      ),
  },
  {
    path: 'refugios/:id/mascotas',
    loadComponent: () =>
      import('./features/pets/shelter-pets.component').then(
        (m) => m.ShelterPetsComponent,
      ),
  },
  {
    path: 'mascotas',
    loadComponent: () =>
      import('./features/pets/pets-catalog.component').then(
        (m) => m.PetsCatalogComponent,
      ),
  },
  {
    path: 'mascotas/nueva',
    canActivate: [authGuard, roleGuard('ALBERGUE')],
    loadComponent: () =>
      import('./features/pets/pet-create.component').then(
        (m) => m.PetCreateComponent,
      ),
  },
  {
    path: 'mascotas/:id/editar',
    canActivate: [authGuard, roleGuard('ALBERGUE')],
    loadComponent: () =>
      import('./features/pets/pet-edit.component').then(
        (m) => m.PetEditComponent,
      ),
  },
  {
    path: 'mascotas/:id',
    loadComponent: () =>
      import('./features/pets/pet-detail.component').then(
        (m) => m.PetDetailComponent,
      ),
  },
  {
    path: 'sobre-nosotros',
    loadComponent: () =>
      import('./features/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'iniciar-sesion',
    loadComponent: () =>
      import('./features/auth/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'registrarse',
    loadComponent: () =>
      import('./features/register/register.component').then(
        (m) => m.RegisterComponent,
      ),
  },
  {
    path: 'mi-adoptante',
    canActivate: [authGuard, roleGuard('ADOPTANTE')],
    loadComponent: () =>
      import('./features/adopters/adopter-profile.component').then(
        (m) => m.AdopterProfileComponent,
      ),
  },
  {
    path: 'mi-adoptante/editar',
    canActivate: [authGuard, roleGuard('ADOPTANTE')],
    loadComponent: () =>
      import('./features/adopters/adopter-edit.component').then(
        (m) => m.AdopterEditComponent,
      ),
  },
  {
    path: 'mi-albergue',
    canActivate: [authGuard, roleGuard('ALBERGUE')],
    loadComponent: () =>
      import('./features/shelters/shelter-profile.component').then(
        (m) => m.ShelterProfileComponent,
      ),
  },
  {
    path: 'mi-albergue/editar',
    canActivate: [authGuard, roleGuard('ALBERGUE')],
    loadComponent: () =>
      import('./features/shelters/shelter-edit.component').then(
        (m) => m.ShelterEditComponent,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
