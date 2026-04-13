import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  OnInit,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { Port } from '../../../core/models/port.model';
import { PortService } from '../../../core/services/port.service';
import { VesselVoyageService } from '../../../core/services/vessel-voyage.service';
import { daysBetween, parseDDMMYYYY } from '../../../shared/utils/date.utils';
import { EmissionsBadgeComponent } from '../components/emissions-badge/emissions-badge';
import { VoyageTableComponent } from '../components/voyage-table/voyage-table';

@Component({
  selector: 'app-port-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, EmissionsBadgeComponent, VoyageTableComponent],
  styleUrl: './port-detail.scss',
  template: `
    <a routerLink="/ports" class="back-link">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M19 12H5m0 0l7 7m-7-7l7-7"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      Back to Ports
    </a>

    @if (port()) {
      <div class="port-header">
        <div class="port-header__title-row">
          <h1>{{ port()!.name }}</h1>
          <app-emissions-badge [rating]="port()!.emissionsRating" />
        </div>
        <p class="port-header__country">{{ port()!.country }}</p>
        <p class="port-header__description">{{ port()!.description }}</p>
        @defer {
          <div class="stats-grid">
            <div class="stat-card">
              <span class="stat-card__value">{{ port()!.vesselCalls }}</span>
              <span class="stat-card__label">Vessel Calls</span>
            </div>
            <div class="stat-card">
              <span class="stat-card__value">{{ port()!.numberOfTerminals }}</span>
              <span class="stat-card__label">Terminals</span>
            </div>
            <div class="stat-card">
              <span class="stat-card__value">{{ port()!.numberOfBerths }}</span>
              <span class="stat-card__label">Berths</span>
            </div>
            <div class="stat-card">
              <span class="stat-card__value">{{ port()!.tugboatJobs }}</span>
              <span class="stat-card__label">Tugboat Jobs</span>
            </div>

            @if (averageDays() !== null) {
              <div class="stat-card stat-card--highlight">
                <span class="stat-card__value">{{ averageDays() }}</span>
                <span class="stat-card__label">Avg. Days at Port</span>
              </div>
            }
          </div>
        } @loading (minimum 500ms) {
          <p class="loading">Loading details...</p>
        }
      </div>

      <section>
        <h2 class="section-title">Vessel Voyages</h2>
        @if (filteredVoyages()) {
          <app-voyage-table [voyages]="filteredVoyages()!" />
        } @else {
          <p class="loading">Loading voyages...</p>
        }
      </section>
    } @else {
      <div class="loading" aria-live="polite">Loading port details...</div>
    }
  `,
})
export class PortDetailComponent implements OnInit {
  id = input.required<string>();

  private readonly portService = inject(PortService);
  private readonly voyageService = inject(VesselVoyageService);

  protected readonly port = signal<Port | null>(null);

  private readonly allVoyages = toSignal(this.voyageService.getVesselVoyages());

  protected readonly filteredVoyages = computed(() => {
    const voyages = this.allVoyages();
    const id = this.id();
    if (!voyages) return null;
    return voyages.filter((v) => String(v.portId) === id);
  });

  protected readonly averageDays = computed(() => {
    const voyages = this.filteredVoyages();
    if (!voyages || voyages.length === 0) return null;

    const totalDays = voyages.reduce((sum, v) => {
      const arrival = parseDDMMYYYY(v.portArrivalDate);
      const departure = parseDDMMYYYY(v.portDepatureDate);
      return sum + daysBetween(arrival, departure);
    }, 0);

    return Math.round((totalDays / voyages.length) * 10) / 10;
  });

  ngOnInit(): void {
    // Try to read port data passed via router navigation state
    const statePort = history.state?.port as Port | undefined;

    if (statePort?.id === this.id()) {
      this.port.set(statePort);
    } else {
      // Fallback: fetch from API if navigated directly (bookmark, refresh)
      this.portService.getPort(this.id()).subscribe((p) => this.port.set(p));
    }
  }
}
