// import {
//   Component,
//   EventEmitter,
//   Input,
//   Output,
//   inject,
//   OnInit,
//   PLATFORM_ID,
//   ViewEncapsulation
// } from '@angular/core';

// import { isPlatformBrowser } from '@angular/common';
// import { MenuItem } from 'primeng/api';
// import { ButtonModule } from 'primeng/button';
// import { MenubarModule } from 'primeng/menubar';
// import { SelectModule } from 'primeng/select';
// import { FormsModule } from '@angular/forms';

// import { Auth } from '../../service/auth';
// import { Router } from '@angular/router';

// @Component({
//   imports: [
//     ButtonModule,
//     MenubarModule,
//     SelectModule,
//     FormsModule
//   ],
//   selector: 'app-navbar',
//   styleUrl: './navbar.css',
//   templateUrl: './navbar.html',
//   encapsulation: ViewEncapsulation.Emulated
// })
// export class Navbar implements OnInit {

//   isDark = false;

//   private platformId = inject(PLATFORM_ID);
//   private authSer = inject(Auth);
//   private route = inject(Router);

//   isLoggedIn = this.authSer.isLoggedIn;

//   // Sidebar events
//   @Output() menuToggle = new EventEmitter<void>();

//   @Input() sidebarPosition: 'left' | 'right' = 'left';

//   @Output() sidebarPositionChange =
//     new EventEmitter<'left' | 'right'>();

//   sidebarPositions = [
//     { label: 'Left Sidebar', value: 'left' },
//     { label: 'Right Sidebar', value: 'right' }
//   ];

//   get isBrowser(): boolean {
//     return isPlatformBrowser(this.platformId);
//   }

//   ngOnInit(): void {
//     if (this.isBrowser) {
//       this.isDark = localStorage.getItem('theme') === 'dark';
//       this.applyTheme();
//     }
//   }

//   toggleMenu(): void {
//     this.menuToggle.emit();
//   }

//   changeSidebarPosition(position: 'left' | 'right'): void {
//     this.sidebarPositionChange.emit(position);
//   }

//   modeToggle(): void {
//     if (this.isBrowser) {
//       this.isDark = !this.isDark;
//       this.applyTheme();

//       localStorage.setItem(
//         'theme',
//         this.isDark ? 'dark' : 'light'
//       );
//     }
//   }

//   applyTheme(): void {
//     if (this.isBrowser) {
//       document.documentElement.classList.toggle(
//         'app-dark',
//         this.isDark
//       );
//     }
//   }

//   goToLogin(): void {
//     this.route.navigate(['/login']);
//   }

//   logout(): void {
//     this.authSer.logout();
//   }
// }

import {
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
  OnInit,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

import { FormsModule } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { MenubarModule } from 'primeng/menubar';
import { SelectModule } from 'primeng/select';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ToggleSwitchModule } from 'primeng/toggleswitch';

import {
  SidebarSide,
} from 'primeng/types/sidebar';

import { Auth } from '../../service/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    ButtonModule,
    MenubarModule,
    SelectModule,
    SelectButtonModule,
    ToggleSwitchModule,
    FormsModule
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {

  private platformId = inject(PLATFORM_ID);
  private authSer = inject(Auth);
  private router = inject(Router);

  isLoggedIn = this.authSer.isLoggedIn;

  isDark = false;

  @Input() sidebarPosition: SidebarSide = 'left';
  @Output() sidebarPositionChange = new EventEmitter<SidebarSide>();

  sideOptions = [
    { label: 'Left', value: 'left' },
    { label: 'Right', value: 'right' }
  ];

  get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {

    if (this.isBrowser) {
      this.isDark = localStorage.getItem('theme') === 'dark';
      this.applyTheme();
    }

  }

  modeToggle(): void {

    if (!this.isBrowser) return;

    this.isDark = !this.isDark;

    this.applyTheme();

    localStorage.setItem(
      'theme',
      this.isDark ? 'dark' : 'light'
    );

  }

  applyTheme(): void {

    if (!this.isBrowser) return;

    document.documentElement.classList.toggle(
      'app-dark',
      this.isDark
    );

  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  logout(): void {
    this.authSer.logout();
  }
}