import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { CountryItem } from '../model/tourist.model';

@Injectable({ providedIn: 'root' })
export class TouristSer {
  private http = inject(HttpClient);

  private readonly url = 'assets/json/tourist.json';

  getCountries(): Observable<CountryItem[]> {
    return this.http.get<{ data: CountryItem[] }>(this.url).pipe(
      map(res =>
        res.data.map(country => ({
          ...country,
          name: country.countryName,
          states: country.states.map(state => ({
            ...state,
            name: state.stateName
          }))
        }))
      )
    );
  }
}