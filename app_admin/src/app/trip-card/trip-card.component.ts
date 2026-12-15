import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCardComponent {

  @Input() trip: any;

  constructor(
    private tripDataService: TripDataService,
    private authService: AuthenticationService
  ) {}

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  deleteTrip(): void {

    if (!this.isLoggedIn()) {
      alert('Please log in first.');
      return;
    }

    const confirmed = window.confirm(
      'Are you sure you want to delete ' + this.trip.name + '?'
    );

    if (!confirmed) {
      return;
    }

    this.tripDataService.deleteTrip(this.trip.code).subscribe({
      next: () => {
        window.location.reload();
      },
      error: (error) => {
        console.error(error);
        alert('Unable to delete trip.');
      }
    });
  }
}