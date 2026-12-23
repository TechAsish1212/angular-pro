import { TestBed } from '@angular/core/testing';
import { WbConfig } from './wb-config';

describe('WbConfig', () => {
  let service: WbConfig;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WbConfig);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
