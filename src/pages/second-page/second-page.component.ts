// 📌 This is the second page/section component.
// It follows the exact same structure as first-page.component.ts
// selector: 'app-second-page' means you use <app-second-page> in app.html

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-second-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './second-page.component.html',
})
export class SecondPageComponent {}