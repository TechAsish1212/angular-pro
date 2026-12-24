import { Service, signal } from '@angular/core';

@Service()
export class SidebarSer {
    mobileOpen=signal(false);

    openDrawer():void{
        this.mobileOpen.set(true)
    }

    closeDrawer():void{
        this.mobileOpen.set(false);
    }

    toggleDrawer():void{
        this.mobileOpen.update(val=>!val);
    }
}
