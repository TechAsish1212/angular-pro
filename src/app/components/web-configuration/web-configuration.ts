// import { Component, inject, OnDestroy, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Subject, takeUntil } from 'rxjs';

// import { WebConfigService } from '../../service/wb-config';

// type ConfigurationTab = 'sidebar' | 'header';

// @Component({
//   selector: 'app-web-configuration',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './web-configuration.html',
//   styleUrl: './web-configuration.css'
// })
// export class WebConfiguration implements OnInit, OnDestroy {

//   private wbConfig = inject(WebConfigService);
//   private destroy$ = new Subject<void>();

//   sidebarWidth = this.wbConfig.DEFAULT_SIDEBAR_WIDTH;
//   readonly minSidebarWidth = this.wbConfig.MIN_SIDEBAR_WIDTH;
//   readonly maxSidebarWidth = this.wbConfig.MAX_SIDEBAR_WIDTH;

//   activeConfigurationTab: ConfigurationTab = 'sidebar';

//   get sliderFillPercent(): number {
//     const range = this.maxSidebarWidth - this.minSidebarWidth;
//     if (range <= 0) return 0;
//     return ((this.sidebarWidth - this.minSidebarWidth) / range) * 100;
//   }

//   ngOnInit(): void {
//     this.wbConfig.sidebarWidth$
//       .pipe(takeUntil(this.destroy$))
//       .subscribe(width => {
//         this.sidebarWidth = width;
//       });

//     this.wbConfig.configtab$
//       .pipe(takeUntil(this.destroy$))
//       .subscribe(tab => {
//         this.activeConfigurationTab = tab;
//       });
//   }

//   ngOnDestroy(): void {
//     this.destroy$.next();
//     this.destroy$.complete();
//   }

//   selectConfigurationTab(tab: ConfigurationTab): void {
//     this.activeConfigurationTab = tab;
//   }

//   onSidebarWidthInput(event: Event): void {
//     const value = Number((event.target as HTMLInputElement).value);
//     this.wbConfig.setSidebarWidth(value);
//   }
// }


import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

import {
  WebConfigService,
  SidebarSection,
  SidebarSectionId,
  TypographyConfig
} from '../../service/wb-config';

type ConfigurationTab = 'sidebar' | 'header';

@Component({
  selector: 'app-web-configuration',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './web-configuration.html',
  styleUrl: './web-configuration.css'
})
export class WebConfiguration implements OnInit, OnDestroy {

  private wbConfig = inject(WebConfigService);
  private destroy$ = new Subject<void>();

  sidebarWidth = this.wbConfig.DEFAULT_SIDEBAR_WIDTH;
  readonly minSidebarWidth = this.wbConfig.MIN_SIDEBAR_WIDTH;
  readonly maxSidebarWidth = this.wbConfig.MAX_SIDEBAR_WIDTH;

  activeConfigurationTab: ConfigurationTab = 'sidebar';

  sections: SidebarSection[] = [];

  typography: TypographyConfig = this.wbConfig.typography;

  selectedTheme = localStorage.getItem('app-color') || '#10b981';

  themeColors = [
    { name: 'Emerald', value: '#10b981' },
    { name: 'Blue',    value: '#3b82f6' },
    { name: 'Violet',  value: '#8b5cf6' },
    { name: 'Rose',    value: '#f43f5e' },
    { name: 'Orange',  value: '#f97316' },
    { name: 'Amber',   value: '#eab308' },
    { name: 'Cyan',    value: '#06b6d4' },
    { name: 'Teal',    value: '#14b8a6' },
    { name: 'Indigo',  value: '#6366f1' },
    { name: 'Pink',    value: '#ec4899' }
  ];

  readonly allSections: SidebarSection[] = [
    { id: 'web',        label: 'Web Configuration', icon: 'pi pi-globe'   },
    { id: 'theming',    label: 'Theming',           icon: 'pi pi-palette' },
    { id: 'typography', label: 'Typography',        icon: 'pi pi-font'    }
  ];

  get removedSections(): SidebarSection[] {
    return this.allSections.filter(
      s => !this.sections.some(active => active.id === s.id)
    );
  }

  get sliderFillPercent(): number {
    const range = this.maxSidebarWidth - this.minSidebarWidth;
    if (range <= 0) return 0;
    return ((this.sidebarWidth - this.minSidebarWidth) / range) * 100;
  }

  ngOnInit(): void {

    this.wbConfig.sidebarWidth$
      .pipe(takeUntil(this.destroy$))
      .subscribe(width => {
        this.sidebarWidth = width;
      });

    this.wbConfig.configtab$
      .pipe(takeUntil(this.destroy$))
      .subscribe(tab => {
        this.activeConfigurationTab = tab;
      });

    this.wbConfig.sections$
      .pipe(takeUntil(this.destroy$))
      .subscribe(sections => {
        this.sections = sections;
      });

    this.wbConfig.typography$
      .pipe(takeUntil(this.destroy$))
      .subscribe(cfg => {
        this.typography = cfg;
      });

  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  selectConfigurationTab(tab: ConfigurationTab): void {
    this.activeConfigurationTab = tab;
  }

  onSidebarWidthInput(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.wbConfig.setSidebarWidth(value);
  }

  // ---- dynamic sections ----

  removeSection(id: SidebarSectionId): void {
    this.wbConfig.removeSection(id);
  }

  addSection(section: SidebarSection): void {
    this.wbConfig.addSection(section);
  }

  restoreSections(): void {
    this.wbConfig.restoreSections();
  }

  // ---- typography ----

  onFontSizeInput(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.wbConfig.setTypography({ fontSize: value });
  }

  onFontColorInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.wbConfig.setTypography({ fontColor: value });
  }

  onBgColorInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.wbConfig.setTypography({ bgColor: value });
  }

  onFontFamilyChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.wbConfig.setTypography({ fontFamily: value });
  }

  // ---- theme ----

  changeThemeColor(color: string): void {
    this.selectedTheme = color;
    localStorage.setItem('app-color', color);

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