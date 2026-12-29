import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './src/app.component';
import { appServerConfig } from './src/app.config.server';

/** Entrée utilisée uniquement au build, pour écrire les pages HTML. */
const bootstrap = (context: BootstrapContext) => bootstrapApplication(AppComponent, appServerConfig, context);

export default bootstrap;
