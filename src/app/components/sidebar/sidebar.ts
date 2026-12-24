// import { Component, inject, Input } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router';
// import { SidebarModule } from 'primeng/sidebar';
// import { AccordionModule } from 'primeng/accordion';

// import {
//   SidebarSide
// } from 'primeng/types/sidebar';
// import { WebConfigService } from '../../service/wb-config';

// @Component({
//   selector: 'app-sidebar',
//   standalone: true,

//   imports: [
//     CommonModule,
//     RouterModule,
//     SidebarModule,
//     AccordionModule
//   ],

//   templateUrl: './sidebar.html',
//   styleUrl: './sidebar.css'
// })
// export class Sidebar {

//   @Input() side: SidebarSide = 'left';

//   // wbConfig=inject(WebConfigService);

//   showThemeOptions = false;

//   selectedColor = '#10b981';

//   themeColors = [
//     { name: 'Emerald', value: '#10b981' },
//     { name: 'Blue', value: '#3b82f6' },
//     { name: 'Violet', value: '#8b5cf6' },
//     { name: 'Rose', value: '#f43f5e' },
//     { name: 'Orange', value: '#f97316' },
//     { name: 'Amber', value: '#eab308' },
//     { name: 'Cyan', value: '#06b6d4' },
//     { name: 'Teal', value: '#14b8a6' },
//     { name: 'Indigo', value: '#6366f1' },
//     { name: 'Pink', value: '#ec4899' }
//   ];

//   constructor() {
//     const savedColor = localStorage.getItem('app-color');

//     if (savedColor) {
//       this.selectedColor = savedColor;
//     }

//     this.applyTheme(this.selectedColor);
//   }

//   toggleThemeOptions(): void {
//     this.showThemeOptions = !this.showThemeOptions;
//   }

//   changeTheme(color: string): void {
//     this.selectedColor = color;

//     localStorage.setItem('app-color', color);

//     this.applyTheme(color);
//   }

//   private applyTheme(color: string): void {

//     const root = document.documentElement;

//     root.style.setProperty('--p-primary-color', color);
//     root.style.setProperty('--primary-color', color);

//     root.style.setProperty(
//       '--p-primary-hover-color',
//       this.adjustColor(color, -15)
//     );

//     root.style.setProperty(
//       '--p-primary-active-color',
//       this.adjustColor(color, -25)
//     );

//   }

//   private adjustColor(hex: string, amount: number): string {

//     const value = parseInt(hex.replace('#', ''), 16);

//     const red = Math.min(255, Math.max(0, (value >> 16) + amount));
//     const green = Math.min(255, Math.max(0, ((value >> 8) & 0xff) + amount));
//     const blue = Math.min(255, Math.max(0, (value & 0xff) + amount));

//     return `rgb(${red}, ${green}, ${blue})`;

//   }

// }

import {
  Component,
  inject,
  Input,
  OnDestroy,
  OnInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarModule } from 'primeng/sidebar';
import { AccordionModule } from 'primeng/accordion';
import { SidebarSide } from 'primeng/types/sidebar';
import { Subject, takeUntil } from 'rxjs';

import { WebConfigService } from '../../service/wb-config';

@Component({
  selector: 'app-sidebar',
  standalone: true,

  imports: [
    CommonModule,
    RouterModule,
    SidebarModule,
    AccordionModule
  ],

  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar implements OnInit, OnDestroy {

  @Input() side: SidebarSide = 'left';

  private wbConfig = inject(WebConfigService);
  private destroy$ = new Subject<void>();

  showThemeOptions = false;
  selectedColor = '#10b981';

  sidebarWidth = this.wbConfig.DEFAULT_SIDEBAR_WIDTH;

  themeColors = [
    { name: 'Emerald', value: '#10b981' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Violet', value: '#8b5cf6' },
    { name: 'Rose', value: '#f43f5e' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Amber', value: '#eab308' },
    { name: 'Cyan', value: '#06b6d4' },
    { name: 'Teal', value: '#14b8a6' },
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Pink', value: '#ec4899' }
  ];

  constructor() {
    const savedColor = localStorage.getItem('app-color');

    if (savedColor) {
      this.selectedColor = savedColor;
    }

    this.applyTheme(this.selectedColor);
  }

  ngOnInit(): void {
    this.wbConfig.sidebarWidth$
      .pipe(takeUntil(this.destroy$))
      .subscribe(width => {
        this.sidebarWidth = width;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleThemeOptions(): void {
    this.showThemeOptions = !this.showThemeOptions;
  }

  changeTheme(color: string): void {
    this.selectedColor = color;
    localStorage.setItem('app-color', color);
    this.applyTheme(color);
  }

  private applyTheme(color: string): void {
    const root = document.documentElement;

    root.style.setProperty('--p-primary-color', color);
    root.style.setProperty('--primary-color', color);
    root.style.setProperty('--p-primary-hover-color', this.adjustColor(color, -15));
    root.style.setProperty('--p-primary-active-color', this.adjustColor(color, -25));
  }

  private adjustColor(hex: string, amount: number): string {
    const value = parseInt(hex.replace('#', ''), 16);

    const red = Math.min(255, Math.max(0, (value >> 16) + amount));
    const green = Math.min(255, Math.max(0, ((value >> 8) & 0xff) + amount));
    const blue = Math.min(255, Math.max(0, (value & 0xff) + amount));

    return `rgb(${red}, ${green}, ${blue})`;
  }
}