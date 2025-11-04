import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app'; // ✅ Correct import

bootstrapApplication(AppComponent)
  .catch(err => console.error(err));
