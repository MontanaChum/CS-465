import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-trip.component.html',
  styleUrl: './add-trip.component.css'
})
export class AddTripComponent {

  trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  message = '';
  saving = false;

  constructor(
    private tripDataService: TripDataService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (this.saving) {
      return;
    }

    this.saving = true;
    this.message = '';

    this.tripDataService.addTrip(this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error(error);
        this.message = 'Unable to add trip.';
        this.saving = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}