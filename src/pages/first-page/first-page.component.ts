// 📌 Component decorator - this is what turns a regular TypeScript class into an Angular component
// selector: the HTML tag name you use to place this component, e.g. <app-first-page>
// standalone: true means this component doesn't need to be declared in an NgModule (modern Angular way)
// templateUrl: points to the HTML file for this component's structure
// styleUrl: we leave this empty since we're using Tailwind in the HTML directly
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-first-page',
  standalone: true,
  imports: [CommonModule], // 📌 CommonModule gives us access to common Angular directives like *ngIf, *ngFor
  templateUrl: './first-page.component.html',
})
export class FirstPageComponent {

  // 📌 These are component properties - values you can use inside your HTML template
  // The {{ }} syntax in HTML (called interpolation) displays these values

  // Circle progress for ACS card (75%)
  // 📌 Math.PI * 2 * radius gives us the full circumference of the circle
  readonly circumference = 2 * Math.PI * 22; // ≈ 138.23

  // 📌 stroke-dasharray controls how much of the circle border is filled vs empty
  // 0.75 = 75% filled, 0.25 = 25% empty gap
  readonly dashArray = `${this.circumference * 0.75} ${this.circumference * 0.25}`;

  // 📌 stroke-dashoffset shifts the starting point of the dash so it begins at the top
  readonly dashOffset = `${this.circumference * 0.25}`;
}