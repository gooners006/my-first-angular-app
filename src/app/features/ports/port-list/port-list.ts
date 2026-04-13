import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { PortService } from '../../../core/services/port.service';
import { PortCardComponent } from '../components/port-card/port-card';

@Component({
  selector: 'app-port-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PortCardComponent],
  styleUrl: './port-list.scss',
  template: `
    <h1 class="page-title">Ports</h1>
    @if (ports()) {
      <div class="port-grid">
        @for (port of ports(); track port.id) {
          <app-port-card [port]="port" />
        }
      </div>
    } @else {
      <div class="loading" aria-live="polite">Loading ports...</div>
    }
  `,
})
export class PortListComponent {
  private readonly portService = inject(PortService);
  protected readonly ports = toSignal(this.portService.getPorts());
}
