// import { Injectable } from '@angular/core';
// import { BehaviorSubject, Subject } from 'rxjs';

// type TabConfig= 'header' | 'sidebar';


// @Injectable({ providedIn: 'root' })
// export class WebConfigService {

//   readonly MIN_SIDEBAR_WIDTH = 200;
//   readonly MAX_SIDEBAR_WIDTH = 420;
//   readonly DEFAULT_SIDEBAR_WIDTH = 260;

//   private readonly STORAGE_KEY = 'app-sidebar-width';
  
//   private configTabSubject=new Subject<TabConfig>();
//   readonly configtab$=this.configTabSubject.asObservable()

//   openConfigTab(tab:TabConfig):void{
//     this.configTabSubject.next(tab); 
//   }


//   private sidebarWidthSubject = new BehaviorSubject<number>(
//     this.readSavedWidth()
//   );

//   readonly sidebarWidth$ = this.sidebarWidthSubject.asObservable();

//   get sidebarWidth(): number {
//     return this.sidebarWidthSubject.value;
//   }

//   setSidebarWidth(width: number): void {
//     const clamped = Math.min(
//       this.MAX_SIDEBAR_WIDTH,
//       Math.max(this.MIN_SIDEBAR_WIDTH, Math.round(width))
//     );

//     this.sidebarWidthSubject.next(clamped);
//     localStorage.setItem(this.STORAGE_KEY, String(clamped));
//   }

//   resetSidebarWidth(): void {
//     this.setSidebarWidth(this.DEFAULT_SIDEBAR_WIDTH);
//   }

//   private readSavedWidth(): number {
//     const saved = localStorage.getItem(this.STORAGE_KEY);

//     if (!saved) {
//       return this.DEFAULT_SIDEBAR_WIDTH;
//     }

//     const parsed = Number(saved);

//     if (Number.isNaN(parsed)) {
//       return this.DEFAULT_SIDEBAR_WIDTH;
//     }

//     return Math.min(
//       this.MAX_SIDEBAR_WIDTH,
//       Math.max(this.MIN_SIDEBAR_WIDTH, Math.round(parsed))
//     );
//   }
// }




import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

export type ConfigTab = 'sidebar' | 'header';
export type SidebarSectionId = 'web' | 'theming' | 'typography';

export interface SidebarSection {
  id: SidebarSectionId;
  label: string;
  icon: string;
}

export interface TypographyConfig {
  fontSize: number;   // px
  fontColor: string;  // hex
  fontFamily: string;
  bgColor: string;    // hex — sidebar background
}

@Injectable({ providedIn: 'root' })
export class WebConfigService {

  readonly MIN_SIDEBAR_WIDTH = 200;
  readonly MAX_SIDEBAR_WIDTH = 420;
  readonly DEFAULT_SIDEBAR_WIDTH = 260;

  private readonly STORAGE_KEY = 'app-sidebar-width';
  private readonly SECTIONS_KEY = 'app-sidebar-sections';
  private readonly TYPO_KEY = 'app-typography';

  // ---- sidebar width ----
  private sidebarWidthSubject = new BehaviorSubject<number>(this.readSavedWidth());
  readonly sidebarWidth$ = this.sidebarWidthSubject.asObservable();

  get sidebarWidth(): number {
    return this.sidebarWidthSubject.value;
  }

  setSidebarWidth(width: number): void {
    const clamped = Math.min(
      this.MAX_SIDEBAR_WIDTH,
      Math.max(this.MIN_SIDEBAR_WIDTH, Math.round(width))
    );
    this.sidebarWidthSubject.next(clamped);
    localStorage.setItem(this.STORAGE_KEY, String(clamped));
  }

  resetSidebarWidth(): void {
    this.setSidebarWidth(this.DEFAULT_SIDEBAR_WIDTH);
  }

  private readSavedWidth(): number {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (!saved) return this.DEFAULT_SIDEBAR_WIDTH;
    const parsed = Number(saved);
    if (Number.isNaN(parsed)) return this.DEFAULT_SIDEBAR_WIDTH;
    return Math.min(
      this.MAX_SIDEBAR_WIDTH,
      Math.max(this.MIN_SIDEBAR_WIDTH, Math.round(parsed))
    );
  }

  // ---- active configuration tab (sidebar/header) ----
  private configtabSubject = new Subject<ConfigTab>();
  readonly configtab$ = this.configtabSubject.asObservable();

  openConfigTab(tab: ConfigTab): void {
    this.configtabSubject.next(tab);
  }

  // ---- dynamic sidebar sections (reversed order: web before theming) ----
  private readonly DEFAULT_SECTIONS: SidebarSection[] = [
    { id: 'web',        label: 'Web Configuration', icon: 'pi pi-globe'   },
    { id: 'theming',    label: 'Theming',           icon: 'pi pi-palette' },
    { id: 'typography', label: 'Typography',        icon: 'pi pi-font'    }
  ];

  private sectionsSubject = new BehaviorSubject<SidebarSection[]>(
    this.readSavedSections()
  );
  readonly sections$ = this.sectionsSubject.asObservable();

  get sections(): SidebarSection[] {
    return this.sectionsSubject.value;
  }

  removeSection(id: SidebarSectionId): void {
    const next = this.sections.filter(s => s.id !== id);
    this.sectionsSubject.next(next);
    this.persistSections(next);
  }

  addSection(section: SidebarSection): void {
    if (this.sections.some(s => s.id === section.id)) return;
    const next = [...this.sections, section];
    this.sectionsSubject.next(next);
    this.persistSections(next);
  }

  restoreSections(): void {
    this.sectionsSubject.next([...this.DEFAULT_SECTIONS]);
    this.persistSections(this.DEFAULT_SECTIONS);
  }

  private readSavedSections(): SidebarSection[] {
    const saved = localStorage.getItem(this.SECTIONS_KEY);
    if (!saved) return [...this.DEFAULT_SECTIONS];
    try {
      const parsed = JSON.parse(saved) as SidebarSection[];
      if (!Array.isArray(parsed)) return [...this.DEFAULT_SECTIONS];
      return parsed.filter(s =>
        this.DEFAULT_SECTIONS.some(d => d.id === s.id)
      );
    } catch {
      return [...this.DEFAULT_SECTIONS];
    }
  }

  private persistSections(sections: SidebarSection[]): void {
    localStorage.setItem(this.SECTIONS_KEY, JSON.stringify(sections));
  }

  // ---- typography + sidebar bg ----
  private typographySubject = new BehaviorSubject<TypographyConfig>(
    this.readSavedTypography()
  );
  readonly typography$ = this.typographySubject.asObservable();

  get typography(): TypographyConfig {
    return this.typographySubject.value;
  }

  setTypography(patch: Partial<TypographyConfig>): void {
    const next: TypographyConfig = { ...this.typography, ...patch };
    this.typographySubject.next(next);
    localStorage.setItem(this.TYPO_KEY, JSON.stringify(next));
    this.applyTypography(next);
  }

  private readSavedTypography(): TypographyConfig {
    const defaults: TypographyConfig = {
      fontSize: 14,
      fontColor: '#111827',
      fontFamily: 'system-ui',
      bgColor: '#ffffff'
    };
    const saved = localStorage.getItem(this.TYPO_KEY);
    if (!saved) return defaults;
    try {
      const parsed = JSON.parse(saved) as Partial<TypographyConfig>;
      return { ...defaults, ...parsed };
    } catch {
      return defaults;
    }
  }

  applyTypography(cfg: TypographyConfig): void {
    const root = document.documentElement;

    // Global app typography
    root.style.setProperty('--app-font-size', `${cfg.fontSize}px`);
    root.style.setProperty('--app-font-color', cfg.fontColor);
    root.style.setProperty('--app-font-family', cfg.fontFamily);

    // Sidebar-specific vars (consumed by sidebar.css)
    root.style.setProperty('--sidebar-font-size', `${cfg.fontSize}px`);
    root.style.setProperty('--sidebar-font-color', cfg.fontColor);
    root.style.setProperty('--sidebar-font-family', cfg.fontFamily);
    root.style.setProperty('--sidebar-bg', cfg.bgColor);
  }

  constructor() {
    this.applyTypography(this.typography);
  }
}