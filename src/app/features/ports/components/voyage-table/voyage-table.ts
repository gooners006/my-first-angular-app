import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { VesselVoyage } from '../../../../core/models/vessel-voyage.model';
import { daysBetween, parseDDMMYYYY } from '../../../../shared/utils/date.utils';

@Component({
  selector: 'app-voyage-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './voyage-table.scss',
  template: `
    <div class="table-wrap" tabindex="0" role="region" aria-label="Vessel voyages">
      <table>
        <thead>
          <tr>
            <th scope="col">Vessel Name</th>
            <th scope="col">IMO</th>
            <th scope="col">Type</th>
            <th scope="col">Built</th>
            <th scope="col">Arrival</th>
            <th scope="col">Departure</th>
            <th scope="col">Days in Port</th>
          </tr>
        </thead>
        <tbody>
          @for (voyage of voyages(); track voyage.id) {
            <tr>
              <td>{{ voyage.vesselName }}</td>
              <td>{{ voyage.vesselImo }}</td>
              <td>{{ voyage.vesselType }}</td>
              <td>{{ voyage.vesselAge }}</td>
              <td>{{ voyage.portArrivalDate }}</td>
              <td>{{ voyage.portDepatureDate }}</td>
              <td>{{ getDaysInPort(voyage) }}</td>
            </tr>
          } @empty {
            <tr>
              <td colspan="7" class="empty">No vessel voyages recorded.</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class VoyageTableComponent {
  voyages = input.required<VesselVoyage[]>();

  getDaysInPort(voyage: VesselVoyage): number {
    const arrival = parseDDMMYYYY(voyage.portArrivalDate);
    const departure = parseDDMMYYYY(voyage.portDepatureDate);
    return daysBetween(arrival, departure);
  }
}
