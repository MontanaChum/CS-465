import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {

  trip: any = null;
  tripCode = '';
  saving = false;
  errorMessage = '';

  constructor(
    private tripDataService: TripDataService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.tripCode =
      this.route.snapshot.paramMap.get('tripCode') || '';

    this.tripDataService.getTrip(this.tripCode).subscribe({
      next: (data) => {
        this.trip = data;
        this.trip.start = data.start.substring(0, 10);
      },
      error: () => {
        this.errorMessage = 'Unable to load trip.';
      }
    });
  }

  onSubmit(): void {
    this.saving = true;
    this.errorMessage = '';

    this.tripDataService.updateTrip(
      this.tripCode, this.trip
    ).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: () => {
        this.errorMessage = 'Unable to update trip.';
        this.saving = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}