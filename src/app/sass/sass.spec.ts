import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sass } from './sass';

describe('Sass', () => {
  let component: Sass;
  let fixture: ComponentFixture<Sass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sass],
    }).compileComponents();

    fixture = TestBed.createComponent(Sass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
