/* Vesper Visible : page d'accueil (index.html). Les deux pages de démonstration n'utilisent pas ce fichier. */
(function () {
  'use strict';

  var NS = 'vesperlab-visible:';
  function lsGet(k) { try { return localStorage.getItem(NS + k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(NS + k, v); } catch (e) {} }

  var I18N = {
    en: {
      skip: "Skip to the two versions",
      titleKicker: "Accessibility, side by side",
      intro: "The same landing page, built twice. One version treats accessibility as an afterthought. The other builds it in from the start. They look almost identical: same layout, same content. Only the markup underneath differs, and that's what a keyboard, a screen reader, or a Vesper Toolkit bookmarklet actually responds to.",
      card1Title: "Inaccessible version",
      card1Desc: "Div-buttons, missing labels, a broken heading order, a positive tabindex trap, low-contrast text, a fixed-width table: nine barriers, each one a different bookmarklet's target.",
      card1Btn: "Open the inaccessible version",
      card2Title: "Accessible version",
      card2Desc: "The same page, corrected point by point: real buttons, real labels, a sound heading order, sufficient contrast, a table that reflows.",
      card2Btn: "Open the accessible version",
      howToTitle: "How to use this",
      how1: "Put your mouse away and tab through both pages with the keyboard alone. Notice where focus goes missing, or where it jumps somewhere unexpected.",
      how2: "Turn on a screen reader (VoiceOver, NVDA, TalkBack) and listen to both. This is the comparison point that's usually missing: the same content, sounding completely different depending on the markup. No screen reader at hand? The ARIA Reader bookmarklet gives you an idea of what one would announce.",
      how3: 'Run any <a href="https://toolkit.vesperlab.dev/">🦇 Vesper Toolkit</a> bookmarklet on both: Headings, Tab Order, ARIA Reader, Contrast, Link/Image/Label Scan, or a full AC Scan. Compare what each one reports.',
      how4: 'Then open "view source" (or your browser\'s dev tools). Every deliberate issue has a comment right above it explaining what\'s wrong and why, and the accessible version has the matching comment explaining the fix.',
      gameTitle: "Spot the difference",
      gameIntro: "Seven more accessibility errors are hidden across these two pages. None of them show up in an automated scan, not even axe-core, and not even a Vesper Toolkit bookmarklet. Finding them takes a keyboard, a screen reader, or a careful look. Try before you check the answers.",
      gameReveal: "Reveal the answers",
      gameAnswers: [
        "Reading order doesn't match visual order: something positioned with CSS to appear on the right actually comes first in the code. A screen reader hits it before anything else, in a different order than what's on screen. Compare the Tab Order bookmarklet's numbering against what's visible on the page.",
        "Color is the only signal: a required field marked in red with no text, icon, or asterisk to back it up. Someone who can't distinguish that shade of red has no way to know it's required. A grayscale filter exposes it in seconds.",
        "Something moves on its own with no way to stop it: an auto-advancing carousel or a looping animation with no pause button. Ten seconds of watching the page catches it; scanning the markup won't.",
        "A meaningful image is set as a CSS background instead of an &lt;img&gt;: no alt text mechanism can reach it, because there's nothing to attach one to. Turn off images in your browser and see what disappears.",
        "A label says one thing, the control does another: an aria-label that doesn't match what actually happens when you activate it. Listen to what a screen reader announces, then test what the control does.",
        "Focus is invisible: tabbing through the page moves focus somewhere with no visible outline or highlight. Tab through with your eyes on the screen, not the code, and you'll see exactly where it disappears.",
        "Something only appears on hover: a submenu or tooltip a mouse can reveal but a keyboard can't. Unplug your mouse, or just leave it alone, and tab through instead."
      ],
      footer1: "Vesper Visible, built by",
      footer2: "Open source on"
    },
    fr: {
      skip: "Aller aux deux versions",
      titleKicker: "L'accessibilité, côte à côte",
      intro: "La même page d'accueil, construite deux fois. Une version traite l'accessibilité comme un détail réglé après coup. L'autre la construit dès le départ. Elles se ressemblent presque à l'identique : même mise en page, même contenu. Seul le balisage change en dessous, et c'est exactement ce que perçoivent un clavier, un lecteur d'écran ou un bookmarklet du Vesper Toolkit.",
      card1Title: "Version inaccessible",
      card1Desc: "Des div-boutons, des champs sans étiquette, un ordre de titres cassé, un piège de tabindex positif, du texte à faible contraste, un tableau à largeur fixe : neuf barrières, chacune la cible d'un bookmarklet différent.",
      card1Btn: "Ouvrir la version inaccessible",
      card2Title: "Version accessible",
      card2Desc: "La même page, corrigée point par point : de vrais boutons, de vraies étiquettes, un ordre de titres cohérent, un contraste suffisant, un tableau qui s'adapte.",
      card2Btn: "Ouvrir la version accessible",
      howToTitle: "Comment s'en servir",
      how1: "Rangez votre souris et parcourez les deux pages au clavier seulement. Remarquez où le focus disparaît, ou atterrit ailleurs sans prévenir.",
      how2: "Activez un lecteur d'écran (VoiceOver, NVDA, TalkBack) et écoutez les deux versions. C'est le point de comparaison qui manque d'habitude : le même contenu, qui sonne complètement différemment selon le balisage. Pas de lecteur d'écran sous la main ? Le bookmarklet ARIA Reader donne une idée de ce qu'il annoncerait.",
      how3: 'Lancez n\'importe quel bookmarklet du <a href="https://toolkit.vesperlab.dev/">🦇 Vesper Toolkit</a> sur les deux : Headings, Tab Order, ARIA Reader, Contrast, Link/Image/Label Scan, ou un AC Scan complet. Comparez ce que chacun rapporte.',
      how4: 'Ouvrez ensuite « Afficher le code source » (ou les outils de développement du navigateur). Chaque défaut volontaire a un commentaire juste au-dessus qui explique le problème et pourquoi, et la version accessible a le commentaire équivalent qui explique le correctif.',
      gameTitle: "Le jeu des 7 différences",
      gameIntro: "Sept autres erreurs d'accessibilité sont cachées sur ces deux pages. Aucune ne ressort d'un scan automatique, même pas axe-core, même pas un bookmarklet du Vesper Toolkit. Les trouver demande un clavier, un lecteur d'écran, ou un œil attentif. Essayez avant de regarder les réponses.",
      gameReveal: "Voir les réponses",
      gameAnswers: [
        "L'ordre de lecture ne correspond pas à l'ordre visuel : un élément positionné en CSS pour apparaître à droite arrive en fait en premier dans le code. Un lecteur d'écran le rencontre avant tout le reste, dans un ordre différent de ce qui s'affiche. Comparez la numérotation de Tab Order avec ce que vous voyez.",
        "La couleur est le seul indice : un champ obligatoire marqué en rouge, sans texte, ni icône, ni astérisque pour appuyer ça. Une personne qui ne distingue pas cette nuance de rouge n'a aucun moyen de savoir que le champ est obligatoire. Un filtre niveaux de gris la révèle en quelques secondes.",
        "Quelque chose bouge tout seul, sans façon de l'arrêter : un carrousel qui défile automatiquement ou une animation en boucle sans bouton pause. Dix secondes à observer la page suffisent ; lire le code ne suffit pas.",
        "Une image porteuse de sens est posée en fond CSS plutôt qu'en &lt;img&gt; : aucun mécanisme de texte alternatif ne peut l'atteindre, puisqu'il n'y a rien où l'accrocher. Désactivez les images dans le navigateur et regardez ce qui disparaît.",
        "Une étiquette dit une chose, le contrôle en fait une autre : un aria-label qui ne correspond pas à ce qui se passe réellement une fois activé. Écoutez ce qu'un lecteur d'écran annonce, puis testez ce que le contrôle fait.",
        "Le focus est invisible : la tabulation déplace le focus vers un endroit sans contour ni surbrillance visible. Suivez le focus des yeux pendant la tabulation, pas dans le code, et vous verrez exactement où il disparaît.",
        "Quelque chose n'apparaît qu'au survol : un sous-menu ou une infobulle que la souris révèle mais que le clavier ne peut pas atteindre. Débranchez la souris, ou n'y touchez simplement pas, et naviguez au clavier."
      ],
      footer1: "Vesper Visible, réalisé par",
      footer2: "Code source ouvert sur"
    }
  };

  function applyStaticI18n(dict) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-html')];
      if (v != null) el.innerHTML = v;
    });
  }

  function renderAnswers(dict) {
    var list = document.getElementById('game-answers');
    list.innerHTML = '';
    dict.gameAnswers.forEach(function (item) {
      var li = document.createElement('li');
      li.innerHTML = item;
      list.appendChild(li);
    });
  }

  function setLang(lang) {
    var dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    applyStaticI18n(dict);
    renderAnswers(dict);
    lsSet('lang', lang);
    if (window.VesperNav) window.VesperNav.setLang(lang);
  }

  // Réponses du jeu : bouton + aria-expanded (l'état d'ouverture est annoncé)
  var gameBtn = document.getElementById('game-btn'), gamePanel = document.getElementById('game-panel');
  gameBtn.addEventListener('click', function () {
    var open = gameBtn.getAttribute('aria-expanded') !== 'true';
    gameBtn.setAttribute('aria-expanded', String(open));
    gamePanel.hidden = !open;
  });

  // La pastille de langue de l'en-tête partagé : on change de langue sans recharger la page.
  document.addEventListener('vesper-nav:lang', function (e) {
    e.preventDefault();
    var u = new URL(location.href); u.searchParams.set('lang', e.detail.lang);
    history.replaceState(null, '', u.search + u.hash);
    setLang(e.detail.lang);
  });

  // ?lang=fr|en dans l'URL prime sur la préférence enregistrée : permet à un site tiers
  // (le Toolkit, en anglais) de renvoyer directement vers la bonne langue sans surprise.
  var urlMatch = /[?&]lang=(fr|en)\b/.exec(location.search);
  var wantLang = (urlMatch && urlMatch[1]) || lsGet('lang') ||
    ((navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');
  setLang(wantLang);
})();
