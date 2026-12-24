import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { Navbar } from './components/navbar/navbar';
import { Sidebar } from './components/sidebar/sidebar';

import { SidebarSide } from 'primeng/types/sidebar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private router = inject(Router);

  hideNav = signal(false);

  sidebarPosition = signal<SidebarSide>('left');

  mobileSidebarOpen = signal(false);

  constructor() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.hideNav.set(event.urlAfterRedirects === '/login');
        this.mobileSidebarOpen.set(false);
      });
  }

  changeSidebarPosition(position: SidebarSide): void {
    this.sidebarPosition.set(position);
  }

  toggleMobileSidebar(): void {
    this.mobileSidebarOpen.update(v => !v);
  }

  onMobileSidebarOpenChange(open: boolean): void {
    this.mobileSidebarOpen.set(open);
  }
}