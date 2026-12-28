import {
  Component,
  inject,
  Input,
  OnDestroy,
  OnInit,
  HostListener,
  EventEmitter,
  Output
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { SidebarModule } from 'primeng/sidebar';
import { AccordionModule } from 'primeng/accordion';
import { DrawerModule } from 'primeng/drawer';

import { SidebarSide } from 'primeng/types/sidebar';

import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray
} from '@angular/cdk/drag-drop';

import { Subject, takeUntil } from 'rxjs';

import {
  WebConfigService,
  WorkspaceItem,
  SidebarGroupOrder,
  ConfigItem
} from '../../service/wb-config';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    SidebarModule,
    AccordionModule,
    DrawerModule,
    DragDropModule
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar implements OnInit, OnDestroy {

  @Input() side: SidebarSide = 'left';
  @Input() mobileOpen = false;
  @Output() mobileOpenChange = new EventEmitter<boolean>();

  private wbConfig = inject(WebConfigService);
  private destroy$ = new Subject<void>();

  showThemeOptions = false;
  selectedColor = '#10b981';
  sidebarWidth = this.wbConfig.DEFAULT_SIDEBAR_WIDTH;

  isMobile = window.innerWidth <= 768;

  workspace: WorkspaceItem[] = [];
  groupOrder: SidebarGroupOrder[] = [];
  configItems: ConfigItem[] = [];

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

    this.wbConfig.workspace$
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {
        this.workspace = list;
      });

    this.wbConfig.groupOrder$
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {
        this.groupOrder = list;
      });

    this.wbConfig.configItem$
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {
        this.configItems = list;
      });

  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.isMobile = window.innerWidth <= 768;
    if (!this.isMobile) {
      this.setMobileOpen(false);
    }
  }

  onDrawerVisibleChange(visible: boolean): void {
    this.setMobileOpen(visible);
  }

  closeMobileSidebar(): void {
    if (this.isMobile) {
      this.setMobileOpen(false);
    }
  }

  private setMobileOpen(visible: boolean): void {
    if (this.mobileOpen === visible) return;
    this.mobileOpen = visible;
    this.mobileOpenChange.emit(visible);
  }

  openWebConfiguration(): void {
    this.wbConfig.openConfigTab('sidebar');
    this.closeMobileSidebar();
  }

  toggleThemeOptions(): void {
    this.showThemeOptions = !this.showThemeOptions;
  }

  changeTheme(color: string): void {
    this.selectedColor = color;
    localStorage.setItem('app-color', color);
    this.applyTheme(color);
  }

  // ---- Drag & drop handlers ----

  dropWorkspace(event: CdkDragDrop<WorkspaceItem[]>): void {
    const list = [...this.workspace];
    moveItemInArray(list, event.previousIndex, event.currentIndex);
    this.wbConfig.setWorkspaceOrder(list);
  }

  dropGroup(event: CdkDragDrop<SidebarGroupOrder[]>): void {
    const list = [...this.groupOrder];
    moveItemInArray(list, event.previousIndex, event.currentIndex);
    this.wbConfig.setGroupOrder(list);
  }

  dropConfigItem(event: CdkDragDrop<ConfigItem[]>): void {
    const list = [...this.configItems];
    moveItemInArray(list, event.previousIndex, event.currentIndex);
    this.wbConfig.setConfigItemOrder(list);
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