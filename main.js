/* Site de Louis Muller, pianiste.
   Tout le texte vient de content/site.json (modifiable depuis le backoffice Pages CMS).
   Ce fichier ne contient que la mise en page : pas besoin d'y toucher pour changer le contenu. */

(function () {
  "use strict";

  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };
  // Liens dans les textes : [mot cliquable](https://adresse.fr)
  var rt = function (s) {
    return esc(s).replace(/\[([^\]]+)\]\s*\(\s*([^)\s]+)\s*\)/g, function (m, label, url) {
      if (/^(javascript|data|vbscript):/i.test(url)) return label;
      if (!/^(https?:|mailto:|tel:|#|\/)/i.test(url)) url = /@/.test(url) && !/\//.test(url) ? "mailto:" + url : "https://" + url;
      var ext = /^https?:/i.test(url);
      return '<a class="txt-link" href="' + url + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + label + "</a>";
    });
  };
  var paras = function (s) {
    return String(s || "").split(/\n\s*\n/).filter(Boolean)
      .map(function (p) { return "<p>" + rt(p).replace(/\n/g, "<br>") + "</p>"; }).join("");
  };
  var list = function (a) { return Array.isArray(a) ? a : []; };
  var num = function (i) { return ["I", "II", "III", "IV", "V", "VI"][i] || String(i + 1); };

  function render(d) {
    var h = d.hero || {}, ab = d.about || {}, sv = d.services || {}, fo = d.formulas || {},
        rp = d.repertoire || {}, fi = d.finale || {}, rs = d.residences || {}, vd = d.video || {}, ts = d.testimonials || {},
        co = d.corporate || {}, fq = d.faq || {}, ct = d.contact || {};

    if (d.seo && d.seo.title) document.title = d.seo.title;
    if (d.seo && d.seo.description) {
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", d.seo.description);
    }

    var evList = list(ct.events).map(function (x) { return String(x && x.name || x); }).filter(Boolean);
    if (!evList.length) evList = ["Mariage", "Fiançailles", "Anniversaire", "Soirée privée", "Dîner", "Événement d'entreprise", "Bar, restaurant, hôtel", "Autre"];
    var evDef = ct.event_default || "Soirée privée";
    var evOpts = evList.map(function (x) { return "<option" + (x === evDef ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("");
    var abImgs = list(ab.images).filter(function (x) { return x && x.image; });
    if (!abImgs.length && ab.image) abImgs = [{ image: ab.image }];
    var html = "", S = {}, cur = "_hero";
    function cut(k) { S[cur] = html; html = ""; cur = k; }

    html += '<section class="hero" id="top">' +
      '<div class="hero-text">' +
        '<div class="hero-top"><span class="eyebrow">' + esc(h.kicker) + "</span>" +
          (h.credit ? (h.credit_link ? '<a class="credit-m" href="' + esc(h.credit_link) + '" target="_blank" rel="noopener">' + esc(h.credit) + "</a>" : '<span class="credit-m">' + esc(h.credit) + "</span>") : "") +
        "</div>" +
        "<h1>" + esc(h.title) + "</h1>" +
        '<div class="gold-line"></div>' +
        "<p>" + rt(h.subtitle) + "</p>" +
        '<div class="hero-actions">' +
          '<a class="btn" href="#contact">' + esc(h.button || "Me contacter") + "</a>" +
          (vd.youtube ? '<a class="btn btn-ghost" href="#video">Voir la vidéo</a>' : "") +
        "</div>" +
      "</div>" +
      (h.image ? '<div class="hero-img"><img src="' + esc(h.image) + '" alt="' + esc(h.title) + ' au piano" fetchpriority="high">' +
        (h.credit ? (h.credit_link ? '<a class="credit" href="' + esc(h.credit_link) + '" target="_blank" rel="noopener">' + esc(h.credit) + "</a>" : '<span class="credit">' + esc(h.credit) + "</span>") : "") +
        "</div>" : "") +
    "</section>";

    cut("about");
    html += '<section id="apropos"><div class="wrap about-grid">' +
      (abImgs.length > 1 ?
        '<div class="about-img about-slider reveal"><div class="slides">' + abImgs.map(function (x, i) {
          return '<img class="slide" src="' + esc(x.image) + '" alt="' + esc(x.alt || "Photo de " + h.title) + '"' + (i ? ' loading="lazy"' : "") + ">";
        }).join("") + '</div><div class="slider-nav">' +
          '<button type="button" class="sl-btn sl-prev" aria-label="Photo précédente"><svg viewBox="0 0 24 48" aria-hidden="true"><path d="M17 6 L7 24 L17 42" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
          '<span class="sl-count" aria-live="polite"></span>' +
          '<button type="button" class="sl-btn sl-next" aria-label="Photo suivante"><svg viewBox="0 0 24 48" aria-hidden="true"><path d="M7 6 L17 24 L7 42" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>'
      : abImgs.length ? '<div class="about-img reveal"><img src="' + esc(abImgs[0].image) + '" alt="' + esc(abImgs[0].alt || "Portrait de " + h.title) + '" loading="lazy"></div>' : "<div></div>") +
      '<div class="reveal"><span class="eyebrow">' + esc(ab.eyebrow || "À propos") + '</span><h2>' + esc(ab.title) + "</h2>" + '<div class="about-text">' + paras(ab.text) + '</div><button type="button" class="more-text" aria-expanded="false">' + esc(ab.more_label || "Lire la suite") + '</button>' +
        (list(ab.highlights).length ? '<div class="highlights">' + list(ab.highlights).map(function (x) {
          return "<div><strong>" + esc(x.number) + "</strong><span>" + esc(x.label) + "</span></div>";
        }).join("") + "</div>" : "") +
      "</div></div></section>";

    cut("services");
    html += '<section class="services" id="prestations"><div class="wrap">' +
      '<div class="center reveal"><span class="eyebrow">' + esc(sv.eyebrow || "Prestations") + '</span><h2>' + esc(sv.title) + '</h2><div style="height:2rem"></div></div>' +
      '<div class="cards">' + list(sv.items).map(function (x) {
        return '<div class="card reveal"><h3>' + esc(x.title) + "</h3><p>" + rt(x.text) + "</p></div>";
      }).join("") + '</div><p class="swipe-hint">' + esc(sv.swipe_hint || "Faites glisser pour voir tous les événements →") + '</p></div></section>';

    cut("photostrip");
    if (list(d.photostrip).length) {
      html += '<div class="photostrip">' + list(d.photostrip).map(function (x) {
        return '<img class="reveal" src="' + esc(x.image) + '" alt="' + esc(x.alt) + '" loading="lazy">';
      }).join("") + "</div>";
    }

    cut("formulas");
    html += '<section class="formulas"><div class="wrap">' +
      '<div class="center reveal"><span class="eyebrow">' + esc(fo.eyebrow || "Formules") + '</span><h2>' + esc(fo.title) + '</h2><p class="lead">' + rt(fo.note) + "</p></div>" +
      '<div class="formula-grid">' + list(fo.items).map(function (x, i) {
        return '<div class="formula reveal"><div class="num">' + num(i) + "</div><h3>" + esc(x.name) + "</h3><p>" + rt(x.text) + "</p>" +
          '<div class="price">' + esc(x.price || "Sur devis") + "</div>" +
          '<a class="formula-link" href="#contact" data-formula="' + i + '">' + esc(fo.link_text || "Demander cette formule") + ' <span aria-hidden="true">→</span></a></div>';
      }).join("") + "</div></div></section>";

    cut("corporate");
    if (co.show !== false && co.title) {
      html += '<section id="entreprise" class="entreprise"><div class="wrap"><div class="corporate-box' + (co.image ? " with-photo" : "") + ' reveal">' +
        (co.image ? '<figure class="corp-photo"><img src="' + esc(co.image) + '" alt="' + esc(co.image_alt) + '" loading="lazy"></figure>' : "") +
        '<div><span class="eyebrow">' + esc(co.eyebrow || "Entreprises") + '</span><h2>' + esc(co.title) + "</h2>" + (co.image ? "" : "</div><div>") +
        paras(co.text) + '<a class="btn" href="#contact">' + esc(co.button || "Demander un devis") + '</a></div>' +
        "</div></div></section>";
    }

    cut("repertoire");
    html += '<section id="repertoire"><div class="wrap' + (rp.image ? " split" : "") + '"><div>' +
      '<div class="reveal"><span class="eyebrow">' + esc(rp.eyebrow || "Répertoire") + '</span><h2>' + esc(rp.title) + '</h2><p class="lead">' + rt(rp.intro) + '</p><div style="height:1.5rem"></div></div>' +
      '<div class="rep-grid">' + list(rp.items).map(function (x) {
        return '<div class="rep reveal"><h3>' + esc(x.style) + "</h3><p>" + rt(x.examples) + "</p></div>";
      }).join("") + "</div></div>" +
      (rp.image ? '<figure class="side-photo reveal"><img src="' + esc(rp.image) + '" alt="' + esc(rp.image_alt) + '" loading="lazy"></figure>' : "") +
      "</div></section>";

    cut("residences");
    if (list(rs.items).length) {
      html += '<section class="residences"><div class="wrap' + (rs.image ? " split split-rev" : "") + '">' +
        (rs.image ? '<figure class="side-photo reveal"><img src="' + esc(rs.image) + '" alt="' + esc(rs.image_alt) + '" loading="lazy"></figure>' : "") +
        '<div><div class="reveal"><span class="eyebrow">' + esc(rs.eyebrow || "Résidences") + '</span><h2>' + esc(rs.title) + '</h2><div style="height:1.5rem"></div></div>' +
        '<div class="res-list">' + list(rs.items).map(function (x) {
          return '<div class="res reveal"><h3>' + rt(x.name) + "</h3><p>" + rt(x.detail) + "</p></div>";
        }).join("") + "</div></div></div></section>";
    }

    cut("video");
    if (vd.youtube || list(d.gallery).length) html += '<section id="video"><div class="wrap">' +
      '<div class="center reveal"><span class="eyebrow">' + esc(vd.eyebrow || "Écouter") + '</span><h2>' + esc(vd.title || "En vidéo") + '</h2><div style="height:1.5rem"></div></div>' +
      (vd.youtube ? '<div class="video-box reveal"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(vd.youtube) +
        '" title="Vidéo de ' + esc(h.title) + '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>' +
        '<p class="video-caption">' + rt(vd.caption) + "</p>" : "") +
      (list(d.gallery).length ? '<div class="gallery">' + list(d.gallery).map(function (x) {
        return '<img class="reveal" src="' + esc(x.image) + '" alt="' + esc(x.alt) + '" loading="lazy">';
      }).join("") + "</div>" : "") +
      "</div></section>";

    cut("testimonials");
    if (list(ts.items).length || ts.allow_reviews !== false) {
      var shown = Number(ts.visible) || 3;
      var stars = function (n) { n = Math.max(1, Math.min(5, Math.round(Number(n) || 5))); return "★★★★★".slice(0, n) + '<span class="off">' + "★★★★★".slice(n) + "</span>"; };
      html += '<section class="testimonials" id="avis"><div class="wrap">' +
        '<div class="center reveal"><span class="eyebrow">' + esc(ts.eyebrow || "Avis") + '</span><h2>' + esc(ts.title) + '</h2><div style="height:2rem"></div></div>' +
        '<div class="quotes">' + list(ts.items).map(function (x, i) {
          return '<figure class="quote reveal' + (i >= shown ? " extra" : "") + '"' + (i >= shown ? " hidden" : "") + ' style="margin:0"><div class="stars" aria-label="' + esc(x.rating || 5) + ' sur 5">' + stars(x.rating) + "</div><blockquote>" + esc(x.quote) +
            "</blockquote><cite>" + esc(x.author) + (x.event ? " · " + esc(x.event) : "") + "</cite></figure>";
        }).join("") + "</div>" +
        '<div class="review-actions">' +
          (list(ts.items).length > shown ? '<button type="button" class="btn btn-ghost" id="more-reviews" aria-expanded="false">' + esc(ts.more_button || "Plus d'avis") + '</button>' : "") +
          (ts.allow_reviews !== false ? '<button type="button" class="btn" id="leave-review" aria-expanded="false" aria-controls="review-panel">' + esc(ts.review_button || "Laisser un avis") + ' <span class="chev" aria-hidden="true">▾</span></button>' : "") +
        "</div>" +
        (ts.allow_reviews !== false ?
          '<div class="review-panel" id="review-panel"><div class="review-inner"><form id="review-form" novalidate>' +
            '<p class="review-intro">' + esc(ts.review_intro || "Vous avez fait appel à moi ? Votre avis m'aide beaucoup. Il sera publié sur le site après relecture.") + '</p>' +
            '<div><label for="r-name">Prénom et initiale du nom</label><input id="r-name" name="name" required placeholder="Ex. : Claire M."></div>' +
            '<div><label for="r-event">Événement</label><select id="r-event" name="event">' + evOpts + '</select></div>' +
            '<fieldset class="full rating-set"><legend>Votre note</legend><div class="rating">' +
              [5, 4, 3, 2, 1].map(function (n) { return '<input type="radio" id="r-s' + n + '" name="rating" value="' + n + '"' + (n === 5 ? " checked" : "") + '><label for="r-s' + n + '" title="' + n + ' sur 5">★</label>'; }).join("") +
            "</div></fieldset>" +
            '<div class="full"><label for="r-text">Votre avis</label><textarea id="r-text" name="review" required placeholder="Comment s\'est passée la soirée ?"></textarea></div>' +
            '<div class="full"><label for="r-email">Votre e-mail (facultatif, jamais publié)</label><input id="r-email" name="email" type="email" autocomplete="email"></div>' +
            '<input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off">' +
            '<div class="full"><button class="btn" type="submit">Envoyer mon avis</button></div>' +
            '<p class="form-status" role="status"></p>' +
          "</form></div></div>" : "") +
        "</div></section>";
    }


    cut("faq");
    if (list(fq.items).length) {
      html += '<section class="faq"><div class="wrap' + (fq.image ? " split" : "") + '"><div>' +
        '<div class="' + (fq.image ? "" : "center ") + 'reveal"><span class="eyebrow">' + esc(fq.eyebrow || "FAQ") + '</span><h2>' + esc(fq.title) + '</h2><div style="height:1.5rem"></div></div>' +
        list(fq.items).map(function (x) {
          return '<details class="reveal"><summary>' + esc(x.question) + "</summary><p>" + rt(x.answer) + "</p></details>";
        }).join("") + "</div>" +
        (fq.image ? '<figure class="side-photo reveal"><img src="' + esc(fq.image) + '" alt="' + esc(fq.image_alt) + '" loading="lazy"></figure>' : "") +
        "</div></section>";
    }

    cut("contact");
    var tel = String(ct.phone || "").replace(/[^\d+]/g, "");
    html += '<section class="contact" id="contact"><div class="wrap contact-grid">' +
      '<div class="contact-info reveal"><span class="eyebrow">' + esc(ct.eyebrow || "Contact") + '</span><h2>' + esc(ct.title) + "</h2><p>" + rt(ct.text) + "</p>" +
        '<ul class="contact-lines">' +
          (ct.email ? '<li><small>E-mail</small><a href="mailto:' + esc(ct.email) + '">' + esc(ct.email) + "</a></li>" : "") +
          (ct.phone ? '<li><small>Téléphone</small><a href="tel:' + esc(tel) + '">' + esc(ct.phone) + "</a></li>" : "") +
          (ct.instagram ? '<li><small>Instagram</small><a href="https://www.instagram.com/' + esc(ct.instagram) + '/" target="_blank" rel="noopener">@' + esc(ct.instagram) + "</a></li>" : "") +
          (ct.linkaband ? '<li><small>Réserver aussi via</small><a href="' + esc(ct.linkaband) + '" target="_blank" rel="noopener">Linkaband</a></li>' : "") +
        "</ul></div>" +
      '<form class="reveal" id="contact-form" novalidate>' +
        '<div><label for="f-name">Nom</label><input id="f-name" name="name" required autocomplete="name"></div>' +
        '<div><label for="f-email">E-mail</label><input id="f-email" name="email" type="email" required autocomplete="email"></div>' +
        '<div><label for="f-date">Date</label><input id="f-date" name="date" type="date"></div>' +
        '<div><label for="f-type">Événement</label><select id="f-type" name="event">' + evOpts + '</select></div>' +
        '<div class="full"><label for="f-formula">Formule</label><select id="f-formula" name="formula">' +
          list(fo.items).map(function (x) {
            return "<option" + (x.details ? ' data-details="1"' : "") + ">" + esc(x.name) + (x.price ? " · " + esc(x.price.charAt(0).toLowerCase() + x.price.slice(1)) : "") + "</option>";
          }).join("") + '<option value="autre">Autre / Je ne sais pas encore</option></select></div>' +
        '<div class="full other-wrap" hidden><label for="f-other">Votre demande musicale</label><textarea id="f-other" name="other" rows="3" placeholder="Ex. : un violon pour la cérémonie, un répertoire très jazz, je ne sais pas quelle formule choisir..."></textarea></div>' +
        '<div class="full"><label for="f-place">Lieu et nombre d\'invités</label><input id="f-place" name="place" placeholder="Ex. : Paris 7e, 80 invités"></div>' +
        '<div class="full"><label for="f-msg">Votre message</label><textarea id="f-msg" name="message" placeholder="Horaires, ambiance souhaitée, morceaux importants..."></textarea></div>' +
        '<input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off">' +
        '<div class="full"><button class="btn" type="submit">' + esc(ct.submit || "Envoyer la demande") + '</button></div>' +
        '<p class="form-status" role="status"></p>' +
      "</form></div></section>";

    cut("finale");
    if (fi.show !== false && fi.video) {
      html += '<section class="finale" aria-label="Vidéo">' +
        '<video class="finale-video" muted loop playsinline preload="none"' + (fi.poster ? ' poster="' + esc(fi.poster) + '"' : "") + ' data-src="' + esc(fi.video) + '"></video>' +
        '<div class="finale-shade"></div>' +
        (fi.caption ? '<p class="finale-cap">' + rt(fi.caption) + "</p>" : "") +
        '<button class="sound" type="button" aria-pressed="false" aria-label="Activer le son">' +
          '<svg class="ic-off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
          '<svg class="ic-on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
        "</button></section>";
    }

    cut("_end");
    var DEFAULT_ORDER = ["about", "services", "photostrip", "formulas", "corporate", "repertoire", "residences", "video", "testimonials", "faq", "contact"];
    var order = (d.layout && Array.isArray(d.layout.order) && d.layout.order.length) ? d.layout.order : DEFAULT_ORDER;
    var seen = {};
    html = S._hero + order.map(function (k) {
      k = String(k && k.value || k);
      if (seen[k] || k === "_hero" || k === "finale") return "";
      seen[k] = 1;
      return S[k] || "";
    }).join("") + (S.finale || "");
    // Version des photos et vidéos : force le navigateur à recharger après chaque mise à jour
    var me = document.querySelector('script[src*="main.js"]');
    var ver = me && (me.getAttribute("src").split("v=")[1] || "");
    if (ver) html = html.replace(/(src|poster|data-src)="((?:images|videos)\/[^"?]+)"/g, '$1="$2?v=' + ver + '"');
    document.getElementById("app").innerHTML = html;
    // Menu : masque les liens vers les sections retirées et suit l'ordre choisi
    var nav = document.querySelector(".nav-links");
    if (nav) {
      var navLinks = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
      navLinks.forEach(function (a) {
        var t = document.querySelector(a.getAttribute("href")); a.hidden = !t;
        var eb = t && a !== nav.querySelector(".nav-cta") && t.querySelector(".eyebrow");
        if (eb && a.getAttribute("href") !== "#top") a.textContent = eb.textContent;
      });
      var cta = nav.querySelector(".nav-cta");
      navLinks.filter(function (a) { return a !== cta && !a.hidden; }).sort(function (x, y) {
        var ex = document.querySelector(x.getAttribute("href")), ey = document.querySelector(y.getAttribute("href"));
        return ex.compareDocumentPosition(ey) & 4 ? -1 : 1;
      }).forEach(function (a) { nav.insertBefore(a, cta || null); });
    }
    // Barre d'action fixe sur mobile
    var telLink = String(ct.phone || "").replace(/[^\d+]/g, "");
    var bar = document.createElement("div");
    bar.className = "mbar";
    bar.innerHTML = '<a class="mbar-main" href="#contact">' + esc(h.button || "Demander une date") + "</a>" +
      (telLink ? '<a class="mbar-call" href="tel:' + esc(telLink) + '" aria-label="Appeler ' + esc(ct.phone) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg></a>' : "");
    document.body.appendChild(bar);
    setupMobileBar(bar);

    document.getElementById("footer").innerHTML = "© " + new Date().getFullYear() + " " + esc(h.title) + ", pianiste · " +
      (ct.email ? '<a href="mailto:' + esc(ct.email) + '">' + esc(ct.email) + "</a>" : "");

    setupForm(ct);
    setupReviews(ct);
    setupAboutMore();
    setupSlider();
    setupReveal();
    setupFinale();
  }

  function setupReviews(ct) {
    var more = document.getElementById("more-reviews");
    if (more) more.addEventListener("click", function () {
      var open = more.getAttribute("aria-expanded") !== "true";
      document.querySelectorAll(".quote.extra").forEach(function (q) { q.hidden = !open; if (open) q.classList.add("in"); });
      more.setAttribute("aria-expanded", String(open));
      if (!more.dataset.label) more.dataset.label = more.textContent;
      more.textContent = open ? "Moins d'avis" : more.dataset.label;
    });
    var btn = document.getElementById("leave-review"), panel = document.getElementById("review-panel");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var open = !panel.classList.contains("open");
      panel.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (open) setTimeout(function () { var n = document.getElementById("r-name"); if (n) n.focus({ preventScroll: true }); }, 350);
    });
    var form = document.getElementById("review-form"), status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      if (f.get("botcheck")) return;
      if (!f.get("name") || !f.get("review")) { status.textContent = "Merci d'indiquer votre nom et votre avis."; return; }
      var txt = "Nouvel avis pour le site\n\nNom : " + f.get("name") + "\nÉvénement : " + f.get("event") + "\nNote : " + f.get("rating") + "/5\nE-mail : " + (f.get("email") || "-") + "\n\n" + f.get("review");
      if (ct.web3forms_key) {
        status.textContent = "Envoi en cours...";
        fetch("https://api.web3forms.com/submit", {
          method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: ct.web3forms_key, subject: "Nouvel avis (" + f.get("rating") + "/5) : " + f.get("name"), from_name: "Site Louis Muller pianiste",
            nom: f.get("name"), evenement: f.get("event"), note: f.get("rating") + "/5", email: f.get("email") || "", avis: f.get("review") })
        }).then(function (r) { return r.json(); }).then(function (r) {
          if (!r.success) throw new Error();
          form.reset(); status.textContent = "Merci beaucoup ! Votre avis sera publié après relecture.";
        }).catch(function () { status.textContent = "L'envoi a échoué. Vous pouvez m'écrire à " + ct.email + "."; });
      } else {
        window.location.href = "mailto:" + ct.email + "?subject=" + encodeURIComponent("Avis : " + f.get("name")) + "&body=" + encodeURIComponent(txt);
        status.textContent = "Votre messagerie s'ouvre avec l'avis pré-rempli. Merci !";
      }
    });
  }

  // Carrousel de photos (À propos) : la suivante dépasse derrière, flèches et glissé au doigt
  function setupSlider() {
    var box = document.querySelector(".about-slider");
    if (!box) return;
    var slides = Array.prototype.slice.call(box.querySelectorAll(".slide")), n = slides.length, cur = 0;
    var count = box.querySelector(".sl-count");
    var show = function (k) {
      cur = (k + n) % n;
      slides.forEach(function (el, i) {
        var d = (i - cur + n) % n;
        el.className = "slide" + (d === 0 ? " is-cur" : d === 1 ? " is-next" : d === n - 1 ? " is-prev" : "");
        el.setAttribute("aria-hidden", d === 0 ? "false" : "true");
      });
      count.textContent = (cur + 1) + " / " + n;
    };
    box.querySelector(".sl-prev").addEventListener("click", function () { show(cur - 1); });
    box.querySelector(".sl-next").addEventListener("click", function () { show(cur + 1); });
    box.querySelector(".slides").addEventListener("click", function (e) { if (e.target.classList.contains("is-next")) show(cur + 1); });
    var x0 = null;
    box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    });
    show(0);
  }

  function setupAboutMore() {
    var b = document.querySelector(".more-text"), t = document.querySelector(".about-text");
    if (!b || !t) return;
    if (t.querySelectorAll("p").length < 2) { b.remove(); return; }
    b.addEventListener("click", function () {
      var open = t.classList.toggle("open");
      b.setAttribute("aria-expanded", String(open));
      if (!b.dataset.label) b.dataset.label = b.textContent;
      b.textContent = open ? "Réduire" : b.dataset.label;
    });
  }

  function setupMobileBar(bar) {
    var hero = document.querySelector(".hero"), contact = document.getElementById("contact");
    var heroOut = false, contactIn = false;
    var sync = function () { bar.classList.toggle("show", heroOut && !contactIn); };
    if (!("IntersectionObserver" in window)) { bar.classList.add("show"); return; }
    var heroIO = new IntersectionObserver(function (es) { heroOut = !es[0].isIntersecting; sync(); }, { threshold: 0.15 });
    var contactIO = new IntersectionObserver(function (es) { contactIn = es[0].isIntersecting; sync(); }, { threshold: 0.05 });
    if (hero) heroIO.observe(hero);
    if (contact) contactIO.observe(contact);
  }

  function formulaLabel(f) {
    var v = f.get("formula");
    if (v === "autre") return "Autre / je ne sais pas encore" + (f.get("other") ? " : " + f.get("other") : "");
    return (v || "-") + (f.get("other") ? " : " + f.get("other") : "");
  }

  function setupForm(ct) {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var sel = form.querySelector("#f-formula"), other = form.querySelector(".other-wrap");
    var syncOther = function () {
      var opt = sel.options[sel.selectedIndex];
      var show = sel.value === "autre" || !!(opt && opt.dataset.details);
      other.hidden = !show;
      if (!show) other.querySelector("textarea").value = "";
      return show;
    };
    if (sel) {
      sel.addEventListener("change", function () { if (syncOther()) other.querySelector("textarea").focus({ preventScroll: true }); });
      document.querySelectorAll(".formula-link").forEach(function (a) {
        a.addEventListener("click", function () {
          sel.selectedIndex = Number(a.dataset.formula) || 0;
          syncOther();
          sel.classList.add("flash");
          setTimeout(function () { sel.classList.remove("flash"); }, 1600);
        });
      });
    }
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      if (!f.get("name") || !f.get("email")) { status.textContent = "Merci d'indiquer votre nom et votre e-mail."; return; }
      if (f.get("botcheck")) return;
      var summary = "Nom : " + f.get("name") + "\nE-mail : " + f.get("email") + "\nDate : " + (f.get("date") || "-") +
        "\nÉvénement : " + f.get("event") + "\nFormule : " + formulaLabel(f) + "\nLieu / invités : " + (f.get("place") || "-") + "\n\n" + (f.get("message") || "");

      if (ct.web3forms_key) {
        status.textContent = "Envoi en cours...";
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: ct.web3forms_key,
            subject: "Demande de prestation : " + f.get("event") + " (" + (f.get("date") || "date à définir") + ")",
            from_name: "Site Louis Muller pianiste",
            name: f.get("name"), email: f.get("email"), replyto: f.get("email"),
            date: f.get("date"), evenement: f.get("event"), formule: formulaLabel(f), lieu: f.get("place"), message: f.get("message")
          })
        }).then(function (r) { return r.json(); }).then(function (r) {
          if (r.success) { form.reset(); status.textContent = "Merci ! Votre demande est bien partie, je vous réponds sous 24 heures."; }
          else throw new Error();
        }).catch(function () {
          status.textContent = "L'envoi a échoué. Écrivez-moi directement à " + ct.email + ".";
        });
      } else {
        var subject = "Demande de prestation : " + f.get("event");
        window.location.href = "mailto:" + ct.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(summary);
        status.textContent = "Votre messagerie s'ouvre avec la demande pré-remplie.";
      }
    });
  }

  // Vidéo de fin : lecture muette quand elle est visible, bouton discret pour le son
  function setupFinale() {
    var box = document.querySelector(".finale");
    if (!box) return;
    var v = box.querySelector("video"), btn = box.querySelector(".sound");
    var load = function () { if (!v.src && v.dataset.src) { v.src = v.dataset.src; } };
    if ("IntersectionObserver" in window) {
      var vio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { load(); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          else { v.pause(); }
        });
      }, { threshold: 0.25 });
      vio.observe(box);
    } else { load(); v.play(); }
    btn.addEventListener("click", function () {
      load();
      v.muted = !v.muted;
      if (!v.muted) { v.volume = 0.8; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      btn.setAttribute("aria-pressed", String(!v.muted));
      btn.setAttribute("aria-label", v.muted ? "Activer le son" : "Couper le son");
    });
  }

  function setupReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  // Navigation
  var nav = document.getElementById("nav");
  var links = document.querySelector(".nav-links");
  var toggle = document.querySelector(".nav-toggle");
  window.addEventListener("scroll", function () { nav.classList.toggle("scrolled", window.scrollY > 40); });
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") links.classList.remove("open"); });

  // Contenu : intégré (aperçu) ou chargé depuis content/site.json
  var inline = document.getElementById("site-data");
  if (inline) { render(JSON.parse(inline.textContent)); return; }
  fetch("content/site.json", { cache: "no-cache" })
    .then(function (r) { return r.json(); })
    .then(render)
    .catch(function () {
      document.getElementById("app").innerHTML = '<p style="padding:8rem 2rem;text-align:center">Le contenu n\'a pas pu être chargé. ' +
        "Si vous ouvrez le fichier en local, utilisez un petit serveur (voir le guide).</p>";
    });
})();
