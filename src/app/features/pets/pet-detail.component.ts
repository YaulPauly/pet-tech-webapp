import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

import { MascotaDto } from '../../core/models/mascota.model';
import { AuthErrorResponse } from '../../core/models/auth.model';
import { MascotaService } from '../../core/services/mascota.service';

@Component({
  selector: 'app-pet-detail',
  imports: [RouterLink, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-5xl space-y-6">
        <a routerLink="/mascotas" class="inline-flex items-center gap-2 text-sm font-medium text-[var(--app-blue)] hover:underline">
          <i class="pi pi-arrow-left text-xs"></i>
          Volver al catalogo
        </a>

        @if (successMessage()) {
          <div class="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {{ successMessage() }}
          </div>
        }

        @if (loading()) {
          <div class="rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">Cargando mascota...</div>
        } @else if (errorMessage()) {
          <div class="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">{{ errorMessage() }}</div>
        } @else if (pet()) {
          <section class="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div class="overflow-hidden rounded-2xl bg-white shadow-sm">
              <img
                [src]="pet()!.fotoUrls[0] || placeholderImage"
                [alt]="pet()!.nombre"
                class="h-[26rem] w-full object-cover"
              />
            </div>

            <div class="rounded-2xl bg-white p-6 shadow-sm">
              <div class="flex items-center justify-between gap-4">
                <div>
                  <p class="text-sm font-medium uppercase tracking-[0.16em] text-[var(--app-green)]">{{ pet()!.estado }}</p>
                  <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{{ pet()!.nombre }}</h1>
                </div>
                <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{{ pet()!.especie }}</span>
              </div>

              <div class="mt-6 grid gap-4 text-sm text-slate-600">
                <p><span class="font-semibold text-slate-900">Raza:</span> {{ pet()!.raza }}</p>
                <p><span class="font-semibold text-slate-900">Edad:</span> {{ pet()!.edadAnios }} años</p>
                <p><span class="font-semibold text-slate-900">Sexo:</span> {{ pet()!.sexo }}</p>
                <p><span class="font-semibold text-slate-900">Tamaño:</span> {{ pet()!.tamano }}</p>
                <p><span class="font-semibold text-slate-900">Ubicacion:</span> {{ pet()!.distrito }}, {{ pet()!.provincia }}, {{ pet()!.departamento }}</p>
                <p><span class="font-semibold text-slate-900">Vacunado:</span> {{ pet()!.vacunado ? 'Si' : 'No' }}</p>
                <p><span class="font-semibold text-slate-900">Esterilizado:</span> {{ pet()!.esterilizado ? 'Si' : 'No' }}</p>
              </div>

              <p class="mt-6 text-sm leading-7 text-slate-600">{{ pet()!.descripcion }}</p>

              <div class="mt-6 flex flex-wrap gap-3">
                <p-button
                  label="Ver refugio"
                  [routerLink]="['/refugios', pet()!.albergueId]"
                  styleClass="rounded-full !border-[var(--app-blue)] !bg-[var(--app-blue)]"
                />
                <p-button
                  label="Mas mascotas del refugio"
                  [routerLink]="['/refugios', pet()!.albergueId, 'mascotas']"
                  [outlined]="true"
                  styleClass="rounded-full"
                />
              </div>
            </div>
          </section>
        }
      </div>
    </section>
  `,
})
export class PetDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly mascotaService = inject(MascotaService);

  protected readonly pet = signal<MascotaDto | null>(null);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly successMessage = signal<string>(history.state?.message ?? '');
  protected readonly placeholderImage =
    'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80';

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.mascotaService.getById(id).subscribe({
      next: (pet) => {
        this.pet.set(pet);
        this.loading.set(false);
      },
      error: (error: AuthErrorResponse) => {
        this.errorMessage.set(error.message);
        this.loading.set(false);
      },
    });
  }
}
