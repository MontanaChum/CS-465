import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TripCardComponent } from './trip-card.component';

describe('TripCardComponent', () => {
  let component: TripCardComponent;
  let fixture: ComponentFixture<TripCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TripCardComponent,
        HttpClientTestingModule
      ],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(TripCardComponent);
    component = fixture.componentInstance;

    component.trip = {
      code: 'TEST001',
      name: 'Test Reef',
      length: '4 nights / 5 days',
      start: '2027-04-15',
      resort: 'Test Reef Resort',
      perPerson: '799.00',
      image: 'reef1.jpg',
      description: 'A sample vacation for testing.'
    };

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the trip name', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Test Reef');
  });

  it('should display the trip price', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('799.00');
  });
});