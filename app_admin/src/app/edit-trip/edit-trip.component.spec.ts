import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { EditTripComponent } from './edit-trip.component';
import { TripDataService } from '../services/trip-data.service';

describe('EditTripComponent', () => {
  let component: EditTripComponent;
  let fixture: ComponentFixture<EditTripComponent>;

  const mockTrip = {
    code: 'TEST001',
    name: 'Test Reef',
    length: '4 nights / 5 days',
    start: '2027-04-15',
    resort: 'Test Reef Resort',
    perPerson: '799.00',
    image: 'reef1.jpg',
    description: 'A sample vacation for testing.'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        EditTripComponent,
        HttpClientTestingModule
      ],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              params: { tripCode: 'TEST001' },
              paramMap: {
                get: () => 'TEST001'
              }
            },
            params: of({ tripCode: 'TEST001' })
          }
        }
      ]
    }).compileComponents();

    const service = TestBed.inject(TripDataService);

    spyOn(service, 'getTrip')
      .and.returnValue(of(mockTrip));

    fixture = TestBed.createComponent(EditTripComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the existing trip', () => {
    expect(component.trip.name).toBe('Test Reef');
  });

  it('should display the existing price', () => {
    expect(component.trip.perPerson).toBe('799.00');
  });
});