import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
} from '@angular/core';
import { Router } from '@angular/router';

import { Port } from '../../../../core/models/port.model';
import { EmissionsBadgeComponent } from '../emissions-badge/emissions-badge';

@Component({
  selector: 'app-port-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [EmissionsBadgeComponent],
  styleUrl: './port-card.scss',
  template: `
    <a
      class="card"
      [href]="'/ports/' + port().id"
      (click)="navigate($event)"
    >
      <div class="card__header">
        <h3 class="card__name">{{ port().name }}</h3>
        <app-emissions-badge [rating]="port().emissionsRating" />
      </div>
      <p class="card__country">{{ port().country }}</p>
      <div class="card__stats">
        <div class="card__stat">
          <span class="card__stat-value">{{ port().vesselCalls }}</span>
          <span class="card__stat-label">Vessel Calls</span>
        </div>
        <div class="card__stat">
          <span class="card__stat-value">{{ port().numberOfTerminals }}</span>
          <span class="card__stat-label">Terminals</span>
        </div>
        <div class="card__stat">
          <span class="card__stat-value">{{ port().numberOfBerths }}</span>
          <span class="card__stat-label">Berths</span>
        </div>
      </div>
    </a>
  `,
})
export class PortCardComponent {
  port = input.required<Port>();

  private readonly router = inject(Router);

  navigate(event: Event): void {
    event.preventDefault();
    this.router.navigate(['/ports', this.port().id], {
      state: { port: this.port() },
    });
  }
}
