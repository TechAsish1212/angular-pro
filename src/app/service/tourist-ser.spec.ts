import { TestBed } from '@angular/core/testing';
import { TouristSer } from './tourist-ser';

describe('TouristSer', () => {
  let service: TouristSer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TouristSer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
