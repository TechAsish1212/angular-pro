// import { Component, inject, signal } from '@angular/core';
// import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
// import { filter } from 'rxjs';

// import { Navbar } from './components/navbar/navbar';
// import { Sidebar } from './components/sidebar/sidebar';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet, Navbar, Sidebar],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

//   private router = inject(Router);

//   hideNav = signal(false);

//   sidebarVisible = false;

//   sidebarPosition = signal<'left' | 'right'>('left');

//   constructor() {
//     this.router.events
//       .pipe(
//         filter(event => event instanceof NavigationEnd)
//       )
//       .subscribe((event: NavigationEnd) => {
//         this.hideNav.set(
//           event.urlAfterRedirects === '/login'
//         );

//         this.sidebarVisible = false;
//       });
//   }

//   toggleSidebar(): void {
//     this.sidebarVisible = !this.sidebarVisible;
//   }

//   closeSidebar(): void {
//     this.sidebarVisible = false;
//   }

//   changeSidebarPosition(position: 'left' | 'right'): void {
//     this.sidebarPosition.set(position);
//     this.closeSidebar();
//   }
// }

import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { Navbar } from './components/navbar/navbar';
import { Sidebar } from './components/sidebar/sidebar';

import {
  SidebarCollapsible,
  SidebarSide,
  SidebarVariant
} from 'primeng/types/sidebar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Navbar,
    Sidebar
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private router = inject(Router);

  hideNav = signal(false);

  sidebarPosition = signal<SidebarSide>('left');

  sidebarVariant = signal<SidebarVariant>('sidebar');

  sidebarCollapsible = signal<SidebarCollapsible>('icon');

  sidebarOverlay = signal(false);

  sidebarOpenOnHover = signal(false);

  sidebarBackdrop = signal(false);

  constructor() {

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event: NavigationEnd) => {

        this.hideNav.set(
          event.urlAfterRedirects === '/login'
        );

      });

  }

  changeSidebarPosition(position: SidebarSide): void {
    this.sidebarPosition.set(position);
  }

  changeSidebarVariant(variant: SidebarVariant): void {
    this.sidebarVariant.set(variant);
  }

  changeCollapsible(value: SidebarCollapsible): void {
    this.sidebarCollapsible.set(value);
  }

  changeOverlay(value: boolean): void {
    this.sidebarOverlay.set(value);
  }

  changeOpenOnHover(value: boolean): void {
    this.sidebarOpenOnHover.set(value);
  }

  changeBackdrop(value: boolean): void {
    this.sidebarBackdrop.set(value);
  }
}