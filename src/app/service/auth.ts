import { isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

@Injectable({providedIn:'root'})
export class Auth  {
    private platformId = inject(PLATFORM_ID);
    private token = signal<string | null>(isPlatformBrowser(this.platformId) ? localStorage.getItem('token') : null);
    private initialized=signal<boolean>(false);
    

    isLoggedIn = computed(() => !!this.token());
    isLoading=computed(()=>!this.initialized());

    initAuth():void{
        if(isPlatformBrowser(this.platformId)){
            this.token.set(localStorage.getItem('token'))
        }
        this.initialized.set(true);
    }

    login(username: string, password: string): boolean {
        if (username === 'admin' && password === 'Admin123') {
            const token = 'auth-token'
            if (isPlatformBrowser(this.platformId)) {
                localStorage.setItem('token', token);
            }
            this.token.set(token);
            return true;
            
        }
        return false;
    }

    logout() {
        if(isPlatformBrowser(this.platformId)){
            localStorage.removeItem('token');
        }
        this.token.set(null);
    }
}
