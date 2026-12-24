import { TestBed } from '@angular/core/testing';
import { SidebarSer } from './sidebar-ser';

describe('SidebarSer', () => {
  let service: SidebarSer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SidebarSer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
