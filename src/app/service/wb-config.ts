
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WebConfigService {

  // Sidebar width
  readonly sidebarWidth = signal<number>(260);

  readonly minSidebarWidth = 180;
  readonly maxSidebarWidth = 400;

  setSidebarWidth(width: number): void {
    const validWidth = Math.min(
      this.maxSidebarWidth,
      Math.max(this.minSidebarWidth, width)
    );

    this.sidebarWidth.set(validWidth);
  }

  resetSidebarWidth(): void {
    this.sidebarWidth.set(260);
  }

}
