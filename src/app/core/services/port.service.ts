import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Port } from '../models/port.model';

const API_URL = 'https://6698c1a72069c438cd6fd6e7.mockapi.io/api/v1/ports';

@Injectable({ providedIn: 'root' })
export class PortService {
  private readonly http = inject(HttpClient);

  getPorts(): Observable<Port[]> {
    return this.http
      .get<Record<string, unknown>[]>(API_URL)
      .pipe(map((raw) => raw.map((item) => this.normalizePort(item))));
  }

  getPort(id: string): Observable<Port> {
    return this.http
      .get<Record<string, unknown>>(`${API_URL}/${id}`)
      .pipe(map((item) => this.normalizePort(item)));
  }

  private normalizePort(raw: Record<string, unknown>): Port {
    return {
      id: raw['id'] as string,
      name: raw['name'] as string,
      description: raw['description'] as string,
      country: raw['country'] as string,
      numberOfTerminals: raw['numberOfTerminals'] as number,
      numberOfBerths: raw['numberOfBerths'] as number,
      emissionsRating:
        (raw['emissionsRating'] as string) ?? (raw['Emissions rating'] as string) ?? 'N/A',
      vesselCalls: raw['vesselCalls'] as number,
      tugboatJobs: raw['tugboatJobs'] as number,
    };
  }
}
