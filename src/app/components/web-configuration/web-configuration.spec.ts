import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WebConfiguration } from './web-configuration';

describe('WebConfiguration', () => {
  let component: WebConfiguration;
  let fixture: ComponentFixture<WebConfiguration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebConfiguration],
    }).compileComponents();

    fixture = TestBed.createComponent(WebConfiguration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
