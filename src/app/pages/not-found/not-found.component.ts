import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col items-center justify-center min-h-screen bg-[#f9fafb] text-center">
      <h1 class="text-4xl font-bold text-gray-800 mb-2">Page Not Found</h1>
      <p class="text-gray-600 mb-6">The page you’re looking for doesn’t exist or has been moved.</p>
      <button
        (click)="goHome()"
        class="px-6 py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition"
      >
        Go to Home
      </button>
    </div>
  `,
})
export class NotFoundComponent {
  private router = inject(Router);
  goHome() {
    this.router.navigate(['']);
  }
}
