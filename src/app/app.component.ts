import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <ion-app>
      <div class="app-content">
        <router-outlet></router-outlet>
      </div>
    </ion-app>
  `,
  styles: [``]
})
export class AppComponent {}
