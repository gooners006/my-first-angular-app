import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { VesselVoyage } from '../models/vessel-voyage.model';

const API_URL = 'https://6698c1a72069c438cd6fd6e7.mockapi.io/api/v1/vessel-voyage';

@Injectable({ providedIn: 'root' })
export class VesselVoyageService {
  private readonly http = inject(HttpClient);

  getVesselVoyages(): Observable<VesselVoyage[]> {
    return this.http.get<VesselVoyage[]>(API_URL).pipe(
      map((voyages) =>
        voyages.map((v) => ({
          ...v,
          vesselName: v.vesselName.trim(),
          vesselType: v.vesselType.trim(),
        })),
      ),
    );
  }
}
