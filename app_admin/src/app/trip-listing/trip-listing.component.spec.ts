import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { TripListingComponent } from './trip-listing.component';
import { TripDataService } from '../services/trip-data.service';

describe('TripListingComponent', () => {
  let component: TripListingComponent;
  let fixture: ComponentFixture<TripListingComponent>;

  const mockTrips = [
    {
      code: 'TEST001',
      name: 'Test Reef',
      length: '4 nights / 5 days',
      start: '2027-04-15',
      resort: 'Test Reef Resort',
      perPerson: '799.00',
      image: 'reef1.jpg',
      description: 'A sample vacation for testing.'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TripListingComponent,
        HttpClientTestingModule
      ],
      providers: [
        provideRouter([])
      ]
    }).compileComponents();

    const service = TestBed.inject(TripDataService);

    spyOn(service, 'getTrips')
      .and.returnValue(of(mockTrips));

    fixture = TestBed.createComponent(TripListingComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load mock trips', () => {
    expect(component.trips.length).toBe(1);
  });

  it('should display the mock trip', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Test Reef');
  });
});