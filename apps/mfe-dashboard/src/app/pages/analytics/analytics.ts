import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'dash-analytics',
  imports: [MatCardModule, MatProgressBarModule],
  template: `
    <h1>Analytics</h1>
    <div class="cards">
      @for (channel of channels; track channel.name) {
        <mat-card appearance="outlined">
          <mat-card-header>
            <mat-card-title>{{ channel.name }}</mat-card-title>
            <mat-card-subtitle>{{ channel.share }}% of traffic</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <mat-progress-bar mode="determinate" [value]="channel.share" />
          </mat-card-content>
        </mat-card>
      }
    </div>
  `,
  styles: `
    .cards { display: flex; flex-direction: column; gap: 16px; margin-top: 16px; max-width: 480px; }
  `,
})
export class Analytics {
  protected readonly channels = [
    { name: 'Organic search', share: 46 },
    { name: 'Direct', share: 27 },
    { name: 'Referral', share: 17 },
    { name: 'Social', share: 10 },
  ];
}
