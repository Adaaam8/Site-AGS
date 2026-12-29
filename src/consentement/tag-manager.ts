const CONTENEUR = 'GTM-WSXMKHVB';

/** Charge Google Tag Manager. À appeler uniquement après « Accepter ». */
export function chargerTagManager(): void {
  const fenetre = window as unknown as { dataLayer?: unknown[] };
  if (fenetre.dataLayer) return; // déjà chargé

  fenetre.dataLayer = [{ 'gtm.start': Date.now(), event: 'gtm.js' }];
  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtm.js?id=${CONTENEUR}`;
  script.async = true;
  document.head.appendChild(script);
}

/** Un script déjà lancé ne peut pas être arrêté : on efface les cookies de Google, puis on recharge la page. */
export function arreterTagManager(): void {
  if (!('dataLayer' in window)) return;

  const domaine = location.hostname.replace(/^www\./, '');
  for (const cookie of document.cookie.split('; ')) {
    const nom = cookie.split('=')[0];
    if (!/^_(ga|gid|gat|gcl)/.test(nom)) continue;
    document.cookie = `${nom}=; path=/; max-age=0`;
    document.cookie = `${nom}=; path=/; max-age=0; domain=.${domaine}`;
  }
  location.reload();
}
