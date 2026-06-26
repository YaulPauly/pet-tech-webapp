import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

import { AlbergueDto } from '../../core/models/albergue.model';
import { AuthService } from '../../core/services/auth.service';
import { AlbergueService } from '../../core/services/albergue.service';
import { MascotaDto } from '../../core/models/mascota.model';
import { AuthErrorResponse } from '../../core/models/auth.model';
import { MascotaService } from '../../core/services/mascota.service';
import { mapMascotaToPetCard } from '../../core/utils/ui-card-mappers';
import { PetCardComponent } from '../../shared/components/pet-card/pet-card.component';

@Component({
  selector: 'app-shelter-detail',
  imports: [RouterLink, ButtonModule, PetCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-6xl space-y-6">
        <a routerLink="/refugios" class="inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] hover:underline">
          <i class="pi pi-arrow-left text-xs"></i>
          Volver a refugios
        </a>

        @if (loading()) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">Cargando refugio...</div>
        } @else if (errorMessage()) {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">{{ errorMessage() }}</div>
        } @else if (shelter()) {
          <section class="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div class="overflow-hidden rounded-2xl bg-white shadow-sm">
              <img
                [src]="shelter()!.logoUrl || placeholderImage"
                [alt]="shelter()!.nombre"
                class="h-[28rem] w-full object-cover"
              />
            </div>

            <div class="rounded-2xl bg-white p-6 shadow-sm">
              <div class="flex items-center justify-between gap-4">
                <div>
                  <p class="text-sm font-medium uppercase tracking-[0.16em] text-[var(--app-green)]">{{ shelter()!.estado }}</p>
                  <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{{ shelter()!.nombre }}</h1>
                </div>
                @if (isOwner()) {
                  <p-button
                    label="Editar"
                    routerLink="/mi-albergue/editar"
                    styleClass="rounded-full !border-[var(--app-blue)] !bg-[var(--app-blue)]"
                  />
                }
              </div>

              <div class="mt-6 grid gap-4 text-sm text-slate-600">
                <p><span class="font-semibold text-slate-900">Ubicacion:</span> {{ shelter()!.distrito }}, {{ shelter()!.provincia }}, {{ shelter()!.departamento }}</p>
                <p><span class="font-semibold text-slate-900">Direccion:</span> {{ shelter()!.direccion }}</p>
                <p><span class="font-semibold text-slate-900">Email de contacto:</span> {{ shelter()!.emailContacto }}</p>
                <p><span class="font-semibold text-slate-900">Celular:</span> {{ shelter()!.celular || 'No registrado' }}</p>
                <p><span class="font-semibold text-slate-900">Año de fundacion:</span> {{ shelter()!.anioFundacion }}</p>
                <p><span class="font-semibold text-slate-900">Mascotas publicadas:</span> {{ pets().length }}</p>
              </div>

              <p class="mt-6 text-sm leading-7 text-slate-600">{{ shelter()!.descripcion }}</p>

              <div class="mt-6 flex flex-wrap gap-3">
                <p-button
                  label="Ver todas sus mascotas"
                  [routerLink]="['/refugios', shelter()!.id, 'mascotas']"
                  styleClass="rounded-full !border-[var(--app-green)] !bg-[var(--app-green)]"
                />
                @if (shelter()!.sitioWeb) {
                  <a
                    [href]="shelter()!.sitioWeb!"
                    target="_blank"
                    rel="noreferrer"
                    class="inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
                  >
                    Sitio web
                  </a>
                }
              </div>
            </div>
          </section>

          @if (petCards().length) {
            <section class="space-y-4">
              <div class="flex items-center justify-between">
                <h2 class="text-2xl font-semibold tracking-tight text-slate-900">Mascotas destacadas</h2>
                <a
                  [routerLink]="['/refugios', shelter()!.id, 'mascotas']"
                  class="text-sm font-medium text-[var(--app-blue)] hover:underline"
                >
                  Ver todas
                </a>
              </div>

              <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                @for (pet of petCards().slice(0, 3); track pet.id) {
                  <app-pet-card
                    [pet]="pet"
                    [detailRoute]="['/mascotas', pet.id]"
                    buttonLabel="Ver detalle"
                  />
                }
              </div>
            </section>
          }
        }
      </div>
    </section>
  `,
})
export class ShelterDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly albergueService = inject(AlbergueService);
  private readonly mascotaService = inject(MascotaService);
  private readonly authService = inject(AuthService);

  protected readonly shelter = signal<AlbergueDto | null>(null);
  protected readonly pets = signal<MascotaDto[]>([]);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly placeholderImage =
    'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80';
  protected readonly petCards = computed(() => this.pets().map(mapMascotaToPetCard));
  protected readonly isOwner = computed(() => {
    const currentUser = this.authService.getCurrentUser();
    return currentUser?.rol === 'ALBERGUE' && currentUser.id === this.shelter()?.usuarioId;
  });

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadData(id);
  }

  private loadData(id: number): void {
    this.albergueService.getById(id).subscribe({
      next: (shelter) => {
        this.shelter.set(shelter);
        this.mascotaService.getByShelter(shelter.id).subscribe({
          next: (pets) => {
            this.pets.set(pets);
            this.loading.set(false);
          },
          error: () => this.loading.set(false),
        });
      },
      error: (error: AuthErrorResponse) => {
        this.errorMessage.set(error.message);
        this.loading.set(false);
      },
    });
  }
}
