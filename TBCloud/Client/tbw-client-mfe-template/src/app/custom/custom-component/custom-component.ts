import { Component } from '@angular/core';
import { EventDataService } from '@tb/core';

@Component({
  selector: 'app-custom-component',
  styleUrl: './custom-component.scss',
  templateUrl: './custom-component.html',
  standalone: false
})
export class CustomComponent {
  constructor(private eventData: EventDataService) {
    
  }
}
