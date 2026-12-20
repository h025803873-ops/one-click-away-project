import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hazard-stripes',
  imports: [],
  templateUrl: './hazard-stripes.component.html',
  styleUrl: './hazard-stripes.component.scss',
})
export class HazardStripesComponent {
  @Input() label = '';
}