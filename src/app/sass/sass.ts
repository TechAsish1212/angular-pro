import {
  Component,
  OnInit,
  inject,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

@Component({
  imports: [],
  selector: 'app-sass',
  styleUrl: './sass.css',
  templateUrl: './sass.html',
})
export class Sass implements OnInit {

  private platformId = inject(PLATFORM_ID);

  ngOnInit(): void {

    // Execute only inside browser
    if (isPlatformBrowser(this.platformId)) {

      this.openUPIApp();

    }

  }

  openUPIApp(): void {

    // Additional SSR protection
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const upiParams = new URLSearchParams({

      pa: 'upi@razopay',

      pn: 'INDIANCLEARINGCORPORATIONLIMITED',

      tr: 'VXpLxy4Jak7wItc',

      tn: 'UPI Intent Payment',

      am: '200',

      cu: 'INR',

      mc: '5411'

    });

    const upiUrl = `upi://pay?${upiParams.toString()}`;

    console.log('Opening UPI application:', upiUrl);

    // Automatically redirect to UPI application
    window.location.href = upiUrl;

  }

}