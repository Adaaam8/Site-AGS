import { RenderMode, ServerRoute } from '@angular/ssr';

/** Toutes les adresses de app.routes.ts deviennent un fichier HTML au moment du build. */
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
