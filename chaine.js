// LE COULOIR DU SAVOIR : bandeau « Suivre la chaîne WhatsApp »
// Pour changer le lien ou le texte sur tout le site, modifier ce seul fichier.
(function () {
  var LIEN = 'https://whatsapp.com/channel/0029VbEDDjXK0IBfcDXnq91n';

  // Compter les clics sur tous les liens vers la chaîne, bandeau compris
  document.addEventListener('click', function (e) {
    var lien = e.target.closest && e.target.closest('a[href="' + LIEN + '"]');
    if (lien && typeof window.gtag === 'function') {
      window.gtag('event', 'clic_chaine_whatsapp', {
        page_article: window.location.pathname,
        emplacement: lien.closest('#chaine-haut') ? 'haut' : (lien.closest('#chaine-whatsapp') ? 'bas' : 'page')
      });
    }
  });

  function poser() {
    if (document.getElementById('chaine-whatsapp')) return;

    var style = document.createElement('style');
    style.textContent =
      '#chaine-whatsapp{box-sizing:border-box;clear:both;width:100%;margin:0;padding:36px 24px;background:#F3EFE4;border-top:1px solid #DDD6C5}' +
      '#chaine-whatsapp p{max-width:560px!important;margin:0 auto 8px!important;padding:0!important;text-align:center!important;hyphens:none;text-indent:0!important;color:#2A2A2A!important}' +
      '#chaine-whatsapp .cw-titre{font-family:"Zilla Slab",Georgia,serif!important;font-size:1.3rem!important;font-weight:700!important;line-height:1.3!important;color:#0F4C3A!important}' +
      '#chaine-whatsapp .cw-texte{font-family:"DM Sans",Arial,sans-serif!important;font-size:.95rem!important;font-weight:400!important;line-height:1.55!important}' +
      '#chaine-whatsapp .cw-action{margin:18px auto 0!important}' +
      '#chaine-whatsapp a{display:inline-block;margin:0!important;box-sizing:border-box;min-height:44px;padding:12px 24px;border:0;border-radius:4px;background:#0F4C3A;color:#fff!important;font-family:"DM Sans",Arial,sans-serif;font-size:.95rem;font-weight:600;line-height:20px;text-decoration:none!important}' +
      '#chaine-whatsapp a:hover{background:#0B3A2C}' +
      '#chaine-whatsapp a:focus-visible{outline:3px solid #A8461D;outline-offset:3px}' +
      '@media print{#chaine-whatsapp{display:none}}';
    document.head.appendChild(style);

    var bloc = document.createElement('aside');
    bloc.id = 'chaine-whatsapp';
    bloc.setAttribute('aria-label', 'Chaîne WhatsApp du Couloir du Savoir');
    bloc.innerHTML =
      '<p class="cw-titre">La chaîne WhatsApp du Couloir du Savoir</p>' +
      '<p class="cw-texte">Chaque semaine, un article ou une ressource utile à votre pratique.</p>' +
      '<p class="cw-action"><a target="_blank" rel="noopener">Suivre la chaîne WhatsApp</a></p>';

    var bouton = bloc.querySelector('a');
    bouton.href = LIEN;

    // Juste avant le pied de page ; à défaut, en fin de page.
    var pieds = Array.prototype.filter.call(document.querySelectorAll('footer'), function (f) {
      return !f.classList.contains('signature') && !f.closest('blockquote, figure, aside, .hero');
    });
    var pied = pieds[pieds.length - 1];
    if (pied) pied.parentNode.insertBefore(bloc, pied);
    else document.body.appendChild(bloc);
  }

  // Ligne discrète après le deuxième paragraphe des articles (pas sur les pages de rubrique)
  var SANS_LIGNE = ['', 'index.html', 'ressources.html', 'articles.html', 'recherche.html', 'lexique.html',
    'espace-inspecteurs.html', 'espace-rh-management.html', 'lu-pour-vous.html', 'partenariats.html',
    'a-propos.html', 'politique-confidentialite.html', 'mentions-legales.html', 'temoignages.html',
    'guide-pedagogique-etape-1.html', 'guide-pedagogique-etape-2.html', 'guide-pedagogique-etape-3.html'];

  function poserHaut() {
    var page = window.location.pathname.split('/').pop();
    if (SANS_LIGNE.indexOf(page) !== -1 || document.getElementById('chaine-haut')) return;
    var zone = document.querySelector('main, article') || document.body;
    var paras = Array.prototype.filter.call(zone.querySelectorAll('p'), function (p) {
      return p.textContent.trim().length > 150 &&
        !p.closest('header, nav, aside, footer, blockquote, figure, table, li, a, .hero, .auteur-info, .mot-editeur, .telecharger');
    });
    if (paras.length < 6) return;
    var ligne = document.createElement('p');
    ligne.id = 'chaine-haut';
    ligne.style.cssText = 'font-family:"DM Sans",Arial,sans-serif;font-size:.92rem;line-height:1.5;text-align:left;text-indent:0;margin:1.2rem 0;padding:.6rem 0;border-top:1px solid #DDD6C5;border-bottom:1px solid #DDD6C5;color:#2A2A2A';
    ligne.innerHTML = 'Deux articles chaque dimanche : <a target="_blank" rel="noopener" style="color:#0F4C3A;font-weight:600;text-decoration:underline">suivre la chaîne WhatsApp du Couloir du Savoir</a>';
    ligne.querySelector('a').href = LIEN;
    // Si le paragraphe est dans un encadré, sortir de l'encadré
    var repere = paras[1];
    for (var a = repere.parentElement; a && a !== zone; a = a.parentElement) {
      if (a.textContent.length > 3000) break;
      if (getComputedStyle(a).backgroundColor !== 'rgba(0, 0, 0, 0)') repere = a;
    }
    repere.insertAdjacentElement('afterend', ligne);
  }

  function lancer() { poser(); poserHaut(); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer);
  else lancer();
})();
