import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';

import { WebConfigService } from '../../service/wb-config';

type ConfigurationTab = 'sidebar' | 'header';

@Component({
  selector: 'app-web-configuration',
  standalone: true,
  imports: [CommonModule],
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
}