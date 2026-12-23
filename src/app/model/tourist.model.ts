export interface TouristPlace {
  id: string;
  title: string;
  city: string;
  category: string;
  rating: number;
  reviewsCount: number;
  entryFee: number;
  bestTimeToVisit: string;
  imageUrl: string;
  shortDescription: string;
}

export interface StateItem {
  stateId: string;
  stateName: string;
  name: string;
  capital: string;
  touristPlaces: TouristPlace[];
}

export interface CountryItem {
  countryId: string;
  countryName: string;
  currency: string;
  name: string;
  states: StateItem[];
}