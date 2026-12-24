import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

type TabConfig= 'header' | 'sidebar';

@Injectable({ providedIn: 'root' })
export class WebConfigService {

  readonly MIN_SIDEBAR_WIDTH = 200;
  readonly MAX_SIDEBAR_WIDTH = 420;
  readonly DEFAULT_SIDEBAR_WIDTH = 260;

  private readonly STORAGE_KEY = 'app-sidebar-width';
  
  private configTabSubject=new Subject<TabConfig>();
  readonly configtab$=this.configTabSubject.asObservable()

  openConfigTab(tab:TabConfig):void{
    this.configTabSubject.next(tab); 
  }


  private sidebarWidthSubject = new BehaviorSubject<number>(
    this.readSavedWidth()
  );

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

    if (!saved) {
      return this.DEFAULT_SIDEBAR_WIDTH;
    }

    const parsed = Number(saved);

    if (Number.isNaN(parsed)) {
      return this.DEFAULT_SIDEBAR_WIDTH;
    }

    return Math.min(
      this.MAX_SIDEBAR_WIDTH,
      Math.max(this.MIN_SIDEBAR_WIDTH, Math.round(parsed))
    );
  }
}