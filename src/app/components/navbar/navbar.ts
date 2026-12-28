import {
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
  OnInit,
  HostListener,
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

import { SidebarSide } from 'primeng/types/sidebar';

import { Auth } from '../../service/auth';
import { HeaderConfig, WebConfigService } from '../../service/wb-config';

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
  private wbConfig=inject(WebConfigService);

  isLoggedIn = this.authSer.isLoggedIn;
  isDark = false;

  @Input() sidebarPosition: SidebarSide = 'left';
  @Output() sidebarPositionChange = new EventEmitter<SidebarSide>();
  @Output() menuToggle = new EventEmitter<void>();

  isMobile = window.innerWidth <= 768;
  header:HeaderConfig=this.wbConfig.header;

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

    this.wbConfig.header$.subscribe(cfg=>{
      this.header=cfg;
    })

  }

  @HostListener('window:resize')
  onResize(): void {

    this.isMobile = window.innerWidth <= 768;

  }

  toggleMenu(): void {

    this.menuToggle.emit();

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