/** Une instruction envoyée à Cal.com, par exemple cal('inline', { ... }). */
type InstructionCal = [action: string, ...options: unknown[]];

interface Cal {
  (...instruction: InstructionCal): void;
  q: unknown[];
  ns: Record<string, unknown>;
  loaded: boolean;
}

const ORIGINE = 'https://app.cal.com';

/**
 * Charge le script de Cal.com la première fois, puis renvoie sa fonction de commande.
 * Les instructions données avant la fin du chargement attendent dans la file « q » :
 * c'est le fonctionnement prévu par Cal.com. `enEchec` est appelée si le script est bloqué.
 */
export function chargerCal(enEchec: () => void): Cal {
  const fenetre = window as unknown as { Cal?: Cal };
  if (fenetre.Cal) return fenetre.Cal;

  const cal = ((...instruction: InstructionCal) => void cal.q.push(instruction)) as Cal;
  cal.q = [];
  cal.ns = {};
  cal.loaded = true;
  fenetre.Cal = cal;

  const script = document.createElement('script');
  script.src = `${ORIGINE}/embed/embed.js`;
  script.async = true;
  script.onerror = () => {
    // On repart de zéro : une prochaine visite de la page pourra réessayer.
    delete fenetre.Cal;
    script.remove();
    enEchec();
  };
  document.head.appendChild(script);

  cal('init', { origin: ORIGINE });
  return cal;
}

/** « https://cal.com/adam/appel » donne « adam/appel ». Renvoie une chaîne vide si ce n'est pas un lien cal.com. */
export function cheminCal(lien: string): string {
  const trouve = /^https:\/\/(?:www\.|app\.)?cal\.com\/([^?#]+?)\/?(?:[?#].*)?$/.exec(lien.trim());
  return trouve ? trouve[1] : '';
}
