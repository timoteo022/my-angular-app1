// 📌 This is the last page component - contains the CTA card and footer
// selector: 'app-last-page' means you use <app-last-page> in app.html

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-last-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './last-page.component.html',
})
export class LastPageComponent {

  // 📌 These are component properties used in the template
  // In a real app you'd send this to a backend API
  email = '';
  subscribeEmail = '';

  // 📌 This method runs when the Submit button is clicked
  onSubmit() {
    console.log('Email submitted:', this.email);
    this.email = '';
  }

  // 📌 This method runs when Subscribe button is clicked
  onSubscribe() {
    console.log('Subscribed:', this.subscribeEmail);
    this.subscribeEmail = '';
  }
}