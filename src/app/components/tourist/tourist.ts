import { Component, inject, signal } from '@angular/core';
import { TouristSer } from '../../service/tourist-ser';
import { toSignal } from '@angular/core/rxjs-interop';

import {
  CountryItem,
  StateItem,
  TouristPlace
} from '../../model/tourist.model';

import { CascadeSelectModule } from 'primeng/cascadeselect';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-tourist',
  imports: [
    CommonModule,
    FormsModule,
    CascadeSelectModule,
    TagModule
  ],
  templateUrl: './tourist.html',
  styleUrl: './tourist.css'
})
export class Tourist {

  private touristSer = inject(TouristSer);

  countries = toSignal(
    this.touristSer.getCountries(),
    { initialValue: [] as CountryItem[] }
  );

  selectedState = signal<StateItem | null>(null);

  selectedPlace = signal<TouristPlace | null>(null);

  touristPlaces = signal<TouristPlace[]>([]);


  onDestinationSelect(event: any): void {

    const selected = event.value;

    console.log('Selected option:', selected);

    // Find the parent state of selected tourist place
    for (const country of this.countries()) {

      for (const state of country.states) {

        const foundPlace = state.touristPlaces.find(
          place => place.id === selected.id
        );

        if (foundPlace) {

          this.selectedState.set(state);

          // Display ALL tourist places of this state
          this.touristPlaces.set(state.touristPlaces);

          // Highlight selected destination
          this.selectedPlace.set(foundPlace);

          return;
        }
      }
    }
  }


  clearSelection(): void {

    this.selectedState.set(null);

    this.selectedPlace.set(null);

    this.touristPlaces.set([]);

  }

  selectPlace(place: TouristPlace): void {
    this.selectedPlace.set(place);
  }

}