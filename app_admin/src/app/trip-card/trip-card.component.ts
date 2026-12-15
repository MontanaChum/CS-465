import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCardComponent {

  @Input() trip: any;

  constructor(private tripDataService: TripDataService) {}

  deleteTrip(): void {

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