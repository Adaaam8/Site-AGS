// Reçoit le formulaire de la page /rendez-vous et l'envoie par e-mail avec Brevo.
// Cloudflare Pages exécute ce fichier à l'adresse /api/contact, d'après son emplacement.
// Variables à régler dans Cloudflare, lues dans « env » : BREVO_API_KEY, AGS_SENDER_EMAIL, AGS_SENDER_NAME, AGS_INTERNAL_EMAIL.

const BESOINS = [
  'Un site vitrine',
  'Une boutique en ligne',
  'Un logo, une identité',
  'Être visible sur Google',
  'Je ne sais pas encore',
];

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') {
    return Response.json({ success: false, error: 'Méthode non autorisée.' }, { status: 405, headers: { Allow: 'POST' } });
  }

  let demande;
  try {
    demande = lireDemande(await request.json());
  } catch {
    return refuser(400, 'Demande illisible.');
  }

  // Champ piège : invisible à l'écran, seuls les robots le remplissent.
  // On répond « envoyé » sans rien envoyer, pour ne pas leur donner d'indice.
  if (demande.piege) return Response.json({ success: true });

  const erreurs = verifier(demande);
  if (erreurs.length > 0) return refuser(400, erreurs.join(' '));

  try {
    await envoyerEmail(env, emailPourAdam(env, demande));
  } catch (erreur) {
    console.error('Formulaire : e-mail non envoyé.', erreur.message);
    return refuser(502, 'Votre message n’a pas pu être envoyé.');
  }

  // Adam a reçu le message : si la suite échoue, on le note sans inquiéter le visiteur.
  const suite = await Promise.allSettled([
    envoyerEmail(env, emailPourVisiteur(env, demande)),
    ajouterAuCarnet(env, demande),
  ]);
  for (const etape of suite) {
    if (etape.status === 'rejected') console.warn('Formulaire : étape secondaire échouée.', etape.reason.message);
  }

  return Response.json({ success: true });
}

function refuser(status, error) {
  return Response.json({ success: false, error }, { status });
}

function lireDemande(donnees) {
  if (!donnees || typeof donnees !== 'object') throw new Error('demande vide');
  const texte = (valeur) => (typeof valeur === 'string' ? valeur.trim() : '');
  return {
    // Une seule ligne : le nom sert aussi dans l'objet de l'e-mail.
    nom: texte(donnees.nom).replace(/\s+/g, ' '),
    email: texte(donnees.email),
    besoin: texte(donnees.besoin),
    message: texte(donnees.message),
    piege: texte(donnees.complement),
  };
}

function verifier({ nom, email, besoin, message }) {
  const erreurs = [];
  if (!nom || nom.length > 70) erreurs.push('Indiquez votre nom.');
  if (email.length > 254 || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email)) erreurs.push('Indiquez un e-mail valide.');
  if (!BESOINS.includes(besoin)) erreurs.push('Choisissez votre besoin.');
  if (!message || message.length > 5000) erreurs.push('Écrivez un message de 5 000 caractères maximum.');
  return erreurs;
}

/** Neutralise le HTML : un texte saisi par un visiteur s'affiche, mais ne s'exécute jamais. */
function echapper(texte) {
  const remplacements = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return texte.replace(/[&<>"']/g, (caractere) => remplacements[caractere]);
}

function habiller(contenu) {
  return `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:#0F1923;max-width:600px;margin:0 auto">
  <p style="background:#0F1923;color:#F7F4EF;margin:0;padding:18px 24px;border-bottom:3px solid #E06732;font-family:Georgia,serif;font-size:22px">AGS Concept</p>
  <div style="padding:24px">${contenu}</div>
</div>`;
}

function emailPourAdam(env, { nom, email, besoin, message }) {
  return {
    to: [{ email: env.AGS_INTERNAL_EMAIL }],
    // « Répondre » dans la boîte mail écrit directement au visiteur.
    replyTo: { email, name: nom },
    subject: `Nouveau message de ${nom} : ${besoin}`,
    htmlContent: habiller(`
    <p style="margin:0"><strong>Nom :</strong> ${echapper(nom)}</p>
    <p style="margin:0"><strong>E-mail :</strong> ${echapper(email)}</p>
    <p style="margin:0"><strong>Besoin :</strong> ${echapper(besoin)}</p>
    <p style="margin:20px 0 0;padding-top:20px;border-top:1px solid #CFC7BA">${echapper(message).replace(/\r?\n/g, '<br>')}</p>`),
  };
}

/**
 * Confirmation au visiteur. Elle ne reprend volontairement ni le nom ni le message saisis :
 * sinon un robot pourrait s'en servir pour envoyer son propre texte à n'importe qui.
 */
function emailPourVisiteur(env, { email, besoin }) {
  return {
    to: [{ email }],
    replyTo: { email: env.AGS_SENDER_EMAIL },
    subject: 'J’ai bien reçu votre message',
    htmlContent: habiller(`
    <p style="margin:0">Bonjour,</p>
    <p>J’ai bien reçu votre message. Votre besoin : ${echapper(besoin)}.</p>
    <p>Je vous réponds par e-mail. Si c’est plus simple pour vous, appelez-moi au <a href="tel:+33782928620" style="color:#A9441A">07 82 92 86 20</a>.</p>
    <p style="margin-bottom:0">Adam<br>AGS Concept</p>`),
  };
}

function envoyerEmail(env, email) {
  const sender = { name: env.AGS_SENDER_NAME || 'AGS Concept', email: env.AGS_SENDER_EMAIL };
  return appelerBrevo(env, 'smtp/email', { sender, ...email });
}

/** Ajoute le visiteur aux contacts Brevo (liste n° 2, comme avant). */
function ajouterAuCarnet(env, { nom, email, besoin, message }) {
  const mots = nom.split(' ');
  const LASTNAME = mots.length > 1 ? mots.pop() : '';
  return appelerBrevo(env, 'contacts', {
    email,
    attributes: { FIRSTNAME: mots.join(' '), LASTNAME, PROJECT_TYPE: besoin, DESCRIPTION: message },
    listIds: [2],
    updateEnabled: true,
  });
}

async function appelerBrevo(env, chemin, contenu) {
  const reponse = await fetch(`https://api.brevo.com/v3/${chemin}`, {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(contenu),
    signal: AbortSignal.timeout(8000),
  });
  if (!reponse.ok) throw new Error(`Brevo ${chemin} : ${reponse.status} ${(await reponse.text()).slice(0, 300)}`);
}
