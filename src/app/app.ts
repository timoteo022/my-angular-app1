// 📌 This is your ROOT component.
// Instead of writing HTML directly here (inline template),
// we point to app.html using templateUrl - this keeps things cleaner and easier to manage.

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FirstPageComponent } from '../pages/first-page/first-page.component';
import { SecondPageComponent } from '../pages/second-page/second-page.component';
import { ThirdPageComponent } from '../pages/third-page/third-page.component';
import { LastPageComponent } from '../pages/last-page/last-page.component';

@Component({
  selector: 'app-root',
  standalone: true,

  // 📌 imports[] - register every page component you use inside app.html
  // RouterOutlet enables the <router-outlet> tag in app.html
  imports: [RouterOutlet, FirstPageComponent, SecondPageComponent,ThirdPageComponent, LastPageComponent],

  // 📌 templateUrl points to app.html in the same folder
  // styleUrl points to app.css for any global root-level styles
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // 📌 As your app grows, you can add shared state or logic here
  // For now it stays empty since each page manages its own data
}