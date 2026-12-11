/* Vesper Visible : bande commune des pages accessible.html et inaccessible.html.
   Remplit le texte de la bande dans la langue choisie sur l'accueil (même clé que index.html), ou ?lang=.
   Seule la bande change de langue : le faux site Loremcorp reste en anglais, c'est son contenu de démonstration.
   La bande porte donc son propre attribut lang (critère 3.1.2), la page ne bouge pas. */
(function () {
  'use strict';
  var D = {
    en: {
      label: 'About this demo',
      verBad: 'Inaccessible version', verGood: 'Accessible version',
      tipBad: 'View source to see why each part fails, and what to do instead.',
      tipGood: 'View source to see what changed, and why.',
      note: 'Loremcorp is a fictional company, created for this demo.',
      back: 'Home and answers',
      compare: 'Compare with the other version',
      axeBtn: 'I ran a scan and got an axe-core error on this page. Why?',
      axeP1: 'You probably found the "All page content should be contained by landmarks" (<code>region</code>) flag on the small legal line right below the nav. It\'s real: that line genuinely sits outside every landmark on this page. But look up its details and you\'ll find it tagged <code>best-practice</code>, not a numbered WCAG success criterion. axe-core ships two kinds of rules side by side, in the same report, with the same red styling: rules that map to a WCAG failure, and rules that check organizational best practices with no direct WCAG mapping. This page passes every WCAG-mapped rule. That one best-practice flag is real, and worth knowing about, but it\'s not the same thing as an accessibility barrier for an actual person: the text is static, always visible, and equally readable to everyone regardless of which landmark contains it.',
      axeP2: 'The lesson generalizes past this one rule: a scanner result is a starting point, not a verdict. Some flags need a fix. Some need five seconds of judgment to confirm they\'re fine as-is. Knowing which is which is the actual skill, and a scan can\'t do that part for you.'
    },
    fr: {
      label: 'À propos de cette démo',
      verBad: 'Version inaccessible', verGood: 'Version accessible',
      tipBad: 'Affichez le code source pour voir pourquoi chaque partie échoue, et ce qu\'il faut faire à la place.',
      tipGood: 'Affichez le code source pour voir ce qui a changé, et pourquoi.',
      note: 'Loremcorp est une entreprise fictive, créée pour cette démo.',
      back: 'Accueil et réponses',
      compare: 'Comparer avec l\'autre version',
      axeBtn: 'J\'ai un résultat axe-core sur cette page. Pourquoi ?',
      axeP1: 'Vous avez sans doute trouvé le signalement « All page content should be contained by landmarks » (règle <code>region</code>) sur la petite ligne de mentions légales juste sous la nav. C\'est réel : cette ligne se trouve bel et bien hors de tout landmark sur cette page. Mais regardez les détails de la règle : elle est taguée <code>best-practice</code>, pas un critère WCAG numéroté. axe-core regroupe deux types de règles côte à côte, dans le même rapport, avec le même style rouge : les règles qui correspondent à un vrai échec WCAG, et celles qui vérifient des bonnes pratiques d\'organisation sans correspondance WCAG directe. Cette page passe toutes les règles liées à un critère WCAG. Ce signalement best-practice est réel, et bon à savoir, mais ce n\'est pas la même chose qu\'une barrière d\'accessibilité pour une vraie personne : ce texte est statique, toujours visible, et aussi lisible pour tout le monde peu importe le landmark qui le contient.',
      axeP2: 'La leçon dépasse cette règle précise : un résultat de scan est un point de départ, pas un verdict. Certains signalements ont besoin d\'un correctif. D\'autres ont besoin de cinq secondes de jugement pour confirmer qu\'ils sont déjà corrects. Savoir distinguer les deux, c\'est ça la vraie compétence, et un scan ne peut pas faire cette partie à votre place.'
    }
  };
  var m = /[?&]lang=(fr|en)\b/.exec(location.search);
  var saved = null; try { saved = localStorage.getItem('vesperlab-visible:lang'); } catch (e) {}
  var lang = (m && m[1]) || saved || ((navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');
  var d = D[lang] || D.en;
  var band = document.getElementById('vb');
  band.setAttribute('lang', D[lang] ? lang : 'en');
  band.setAttribute('aria-label', d.label);
  Array.prototype.forEach.call(band.querySelectorAll('[data-vb]'), function (el) {
    var v = d[el.getAttribute('data-vb')]; if (v != null) el.textContent = v;
  });
  Array.prototype.forEach.call(band.querySelectorAll('[data-vb-html]'), function (el) {
    var v = d[el.getAttribute('data-vb-html')]; if (v != null) el.innerHTML = v; // texte écrit par nous
  });
  // Encart axe-core (version accessible seulement) : bouton + aria-expanded
  var btn = document.getElementById('vb-axe-btn'), panel = document.getElementById('vb-axe-panel');
  if (btn && panel) btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  });
})();
