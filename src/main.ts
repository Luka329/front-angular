import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app'; // Aquí estaba el error, cambiamos App por AppComponent

bootstrapApplication(AppComponent).catch((err) => console.error(err));