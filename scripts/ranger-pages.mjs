// Lancé après « ng build ». Angular écrit services/index.html ; on le renomme services.html.
// Cloudflare Pages répond ainsi directement à /services, sans rediriger vers /services/.
// La page 404 devient 404.html, le nom que Cloudflare cherche quand une adresse n'existe pas.
import { existsSync, readdirSync, renameSync, rmdirSync } from 'node:fs';

const pages = readdirSync('dist', { withFileTypes: true })
  .filter((element) => element.isDirectory() && existsSync(`dist/${element.name}/index.html`))
  .map((element) => element.name);

for (const page of pages) {
  renameSync(`dist/${page}/index.html`, `dist/${page}.html`);
  rmdirSync(`dist/${page}`);
}

if (!existsSync('dist/404.html')) throw new Error('dist/404.html est absent : la page 404 ne marcherait pas.');
console.log(`Pages rangées : ${pages.map((page) => `${page}.html`).join(', ')}`);
