import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

export type ConfigTab = 'sidebar' | 'header';
export type SidebarSectionId = 'typography';
export type WorkspaceId = 'users' | 'sass' | 'tourist';
export type SidebarGroupId = 'workspace' | 'configuration';
export type ConfigItemId = 'theming' | 'web';

export interface HeaderConfig {
  title: string;
  showLoginButton: boolean;
  showThemeToggle: boolean;
  showSidebarPosition: boolean;
  height: number;
  bgColor: string;
  textColor: string;
  sticky: boolean;
}

export interface ConfigItem {
  id: ConfigItemId;
  label: string;
  icon: string;
}

export interface WorkspaceItem {
  id: string;
  label: string;
  icon: string;
  route: string;
}

export interface SidebarGroupOrder {
  id: SidebarGroupId;
  label: string;
}

export interface SidebarSection {
  id: SidebarSectionId;
  label: string;
  icon: string;
}

export interface TypographyConfig {
  fontSize: number;
  fontColor: string;
  fontFamily: string;
  bgColor: string;
}

@Injectable({ providedIn: 'root' })
export class WebConfigService {

  readonly MIN_SIDEBAR_WIDTH = 200;
  readonly MAX_SIDEBAR_WIDTH = 420;
  readonly DEFAULT_SIDEBAR_WIDTH = 260;

  private readonly STORAGE_KEY = 'app-sidebar-width';
  private readonly SECTIONS_KEY = 'app-sidebar-sections';
  private readonly TYPO_KEY = 'app-typography';
  private readonly WORKSPACE_KEY = 'app-workspace-order';
  private readonly GROUP_ORDER_KEY = 'app-sidebar-group-order';
  private readonly CONFIG_KEY = 'app-config-order';
  private readonly HEADER_KEY = 'app-header-config';


  private headerSubject = new BehaviorSubject<HeaderConfig>(this.readSavedHeader());
  readonly header$ = this.headerSubject.asObservable();

  get header(): HeaderConfig {
    return this.headerSubject.value;
  }

  setHeader(patch: Partial<HeaderConfig>): void {
    const nxt: HeaderConfig = { ...this.header, ...patch };
    this.headerSubject.next(nxt);
    localStorage.setItem(this.HEADER_KEY, JSON.stringify(nxt));
    this.applyHeader(nxt);
  }

  private readSavedHeader(): HeaderConfig {
    const defaults: HeaderConfig = {
      title: 'NuEdge Corporate',
      showLoginButton: true,
      showThemeToggle: true,
      showSidebarPosition: true,
      height: 64,
      bgColor: '#ffffff',
      textColor: '#111827',  
      sticky: true
    };

    const saved = localStorage.getItem(this.HEADER_KEY);
    if (!saved) return defaults;

    try {
      const parsed = JSON.parse(saved) as Partial<HeaderConfig>;

      const merged: HeaderConfig = { ...defaults, ...parsed };

      if (typeof merged.textColor === 'string' && !merged.textColor.startsWith('#')) {
        merged.textColor = `#${merged.textColor.replace(/^#/, '')}`;
      }
      if (typeof merged.bgColor === 'string' && !merged.bgColor.startsWith('#')) {
        merged.bgColor = `#${merged.bgColor.replace(/^#/, '')}`;
      }

      return merged;
    } catch {
      return defaults;
    }
  }

  applyHeader(cfg: HeaderConfig): void {
    const root = document.documentElement;
    root.style.setProperty('--header-height', `${cfg.height}px`);
    root.style.setProperty('--header-bg', cfg.bgColor);
    root.style.setProperty('--header-text-color', cfg.textColor);
  }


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


  private configtabSubject = new Subject<ConfigTab>();
  readonly configtab$ = this.configtabSubject.asObservable();

  openConfigTab(tab: ConfigTab): void {
    this.configtabSubject.next(tab);
  }


  private readonly DEFAULT_SECTIONS: SidebarSection[] = [
    { id: 'typography', label: 'Typography', icon: 'pi pi-font' }
  ];

  private sectionsSubject = new BehaviorSubject<SidebarSection[]>(this.readSavedSections());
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
      return parsed.filter(s => this.DEFAULT_SECTIONS.some(d => d.id === s.id));
    } catch {
      return [...this.DEFAULT_SECTIONS];
    }
  }

  private persistSections(sections: SidebarSection[]): void {
    localStorage.setItem(this.SECTIONS_KEY, JSON.stringify(sections));
  }


  private typographySubject = new BehaviorSubject<TypographyConfig>(this.readSavedTypography());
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
    root.style.setProperty('--app-font-size', `${cfg.fontSize}px`);
    root.style.setProperty('--app-font-color', cfg.fontColor);
    root.style.setProperty('--app-font-family', cfg.fontFamily);
    root.style.setProperty('--sidebar-font-size', `${cfg.fontSize}px`);
    root.style.setProperty('--sidebar-font-color', cfg.fontColor);
    root.style.setProperty('--sidebar-font-family', cfg.fontFamily);
    root.style.setProperty('--sidebar-bg', cfg.bgColor);
  }


  private readonly DEFAULT_WORKSPACE: WorkspaceItem[] = [
    { id: 'users',   label: 'User Management', icon: 'pi pi-users',   route: '/users'   },
    { id: 'sass',    label: 'Saas',            icon: 'pi pi-palette', route: '/sass'    },
    { id: 'tourist', label: 'Tutorial',        icon: 'pi pi-map',     route: '/tourist' }
  ];

  private workspaceSubject = new BehaviorSubject<WorkspaceItem[]>(this.readSavedWorkspace());
  readonly workspace$ = this.workspaceSubject.asObservable();

  get workspace(): WorkspaceItem[] {
    return this.workspaceSubject.value;
  }

  private readSavedWorkspace(): WorkspaceItem[] {
    const saved = localStorage.getItem(this.WORKSPACE_KEY);
    if (!saved) return [...this.DEFAULT_WORKSPACE];
    try {
      const parsed = JSON.parse(saved) as WorkspaceItem[];
      if (!Array.isArray(parsed)) return [...this.DEFAULT_WORKSPACE];
      const ordered = parsed.filter(p => this.DEFAULT_WORKSPACE.some(d => d.id === p.id));
      const missing = this.DEFAULT_WORKSPACE.filter(d => !ordered.some(o => o.id === d.id));
      return [...ordered, ...missing];
    } catch {
      return [...this.DEFAULT_WORKSPACE];
    }
  }

  moveWorkspace(index: number, direction: -1 | 1): void {
    const list = [...this.workspace];
    const target = index + direction;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    this.workspaceSubject.next(list);
    localStorage.setItem(this.WORKSPACE_KEY, JSON.stringify(list));
  }

  setWorkspaceOrder(list: WorkspaceItem[]): void {
    this.workspaceSubject.next(list);
    localStorage.setItem(this.WORKSPACE_KEY, JSON.stringify(list));
  }


  private readonly DEFAULT_GROUPS: SidebarGroupOrder[] = [
    { id: 'workspace',     label: 'Workspace'     },
    { id: 'configuration', label: 'Configuration' }
  ];

  private groupOrderSubject = new BehaviorSubject<SidebarGroupOrder[]>(this.readSavedGroups());
  readonly groupOrder$ = this.groupOrderSubject.asObservable();

  get groupOrder(): SidebarGroupOrder[] {
    return this.groupOrderSubject.value;
  }

  private readSavedGroups(): SidebarGroupOrder[] {
    const saved = localStorage.getItem(this.GROUP_ORDER_KEY);
    if (!saved) return [...this.DEFAULT_GROUPS];
    try {
      const parsed = JSON.parse(saved) as SidebarGroupOrder[];
      if (!Array.isArray(parsed)) return [...this.DEFAULT_GROUPS];
      const ordered = parsed.filter(o => this.DEFAULT_GROUPS.some(k => k.id === o.id));
      const missing = this.DEFAULT_GROUPS.filter(m => !ordered.some(k => k.id === m.id));
      return [...ordered, ...missing];
    } catch {
      return [...this.DEFAULT_GROUPS];
    }
  }

  moveGroups(index: number, direction: -1 | 1): void {
    const list = [...this.groupOrder];
    const target = index + direction;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    this.groupOrderSubject.next(list);
    localStorage.setItem(this.GROUP_ORDER_KEY, JSON.stringify(list));
  }

  setGroupOrder(list: SidebarGroupOrder[]): void {
    this.groupOrderSubject.next(list);
    localStorage.setItem(this.GROUP_ORDER_KEY, JSON.stringify(list));
  }

  private readonly DEFAULT_CONFIGURATION: ConfigItem[] = [
    { id: 'theming', label: 'Theming',           icon: 'pi pi-palette' },
    { id: 'web',     label: 'Web Configuration', icon: 'pi pi-globe'   }
  ];

  private configItemSubject = new BehaviorSubject<ConfigItem[]>(this.readSavedConfigItems());
  readonly configItem$ = this.configItemSubject.asObservable();

  get configItem(): ConfigItem[] {
    return this.configItemSubject.value;
  }

  readSavedConfigItems(): ConfigItem[] {
    const saved = localStorage.getItem(this.CONFIG_KEY);
    if (!saved) return [...this.DEFAULT_CONFIGURATION];
    try {
      const parsed = JSON.parse(saved) as ConfigItem[];
      if (!Array.isArray(parsed)) return [...this.DEFAULT_CONFIGURATION];
      const ordered = parsed.filter(p => this.DEFAULT_CONFIGURATION.some(d => d.id === p.id));
      const missing = this.DEFAULT_CONFIGURATION.filter(k => !ordered.some(n => n.id === k.id));
      return [...ordered, ...missing];
    } catch {
      return [...this.DEFAULT_CONFIGURATION];
    }
  }

  moveConfig(index: number, direction: -1 | 1): void {
    const list = [...this.configItem];
    const target = index + direction;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    this.configItemSubject.next(list);
    localStorage.setItem(this.CONFIG_KEY, JSON.stringify(list));
  }

  setConfigItemOrder(list: ConfigItem[]): void {
    this.configItemSubject.next(list);
    localStorage.setItem(this.CONFIG_KEY, JSON.stringify(list));
  }

  constructor() {
    this.applyTypography(this.typography);
    this.applyHeader(this.header);
  }
}